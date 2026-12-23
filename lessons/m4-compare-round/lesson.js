/* [Opus] m4-compare-round - So sánh, làm tròn số có nhiều chữ số, dãy số tự nhiên (lớp 4). Original text and figures.
 * Every number line is drawn by model.lineSvg (positions computed: x = 70 + 260 * (n - low) / (high - low)),
 * every pair of numbers in columns by model.columnsSvg. Every rounding / comparison written here is model.round / model.compare.
 * Pictures that are counted by tests: <rect class="digit-box" data-row> (one box per digit), <circle class="ray-dot" data-value>
 * (natural numbers on the ray), <rect class="nb-box" data-value> (a number and its neighbours). */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m4-compare-round/round-line'].model;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', HI = '#fde047';
  var HP = 'hundred-thousands';
  var F = M.format;

  function T(x, y, vi, en, o) {
    o = o || {};
    var fs = o.size || 22, ef = Math.max(18, Math.round(fs * 0.85)), gap = Math.ceil(fs * 1.15);
    var a = o.anchor || 'middle', w = o.weight ? ' font-weight="' + o.weight + '"' : '', f = ' fill="' + (o.fill || INK) + '"';
    if (vi === en) return '<text x="' + x + '" y="' + y + '" text-anchor="' + a + '" font-size="' + fs + '"' + w + f + '>' + vi + '</text>';
    return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + a + '" font-size="' + fs + '"' + w + f + '>' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + a + '" font-size="' + ef + '"' + w + f + '>' + en + '</text></g>';
  }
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
    num(100, 202, 'Nam', 22, INK) + num(300, 202, 'Lan', 22, INK), 220);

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
    boxRow(9999, 18, 'a', BLUE) + T(20, 44, '4 chữ số', '4 digits', { size: 22, weight: 800, fill: BLUE, anchor: 'start' }) +
    boxRow(10000, 96, 'b', ORANGE) + T(20, 122, '5 chữ số', '5 digits', { size: 22, weight: 800, fill: ORANGE, anchor: 'start' }) +
    num(200, 202, '9 999 &lt; 10 000', 34, INK), 220);

  var c6 = 6;
  var picColumns = card(
    arrow(M.columnX(5, c6) - 30, 22, M.columnX(4, c6) + 8, 22, RED, 4) +
    M.columnsSvg(352000, 325000, { y: 36, cols: c6 }) +
    num(M.columnX(5, c6), 198, '=', 30, MUTED) + num(M.columnX(4, c6), 198, '&gt;', 32, RED) +
    T(275, 198, 'so từ trái', 'from the left', { size: 22, weight: 800, fill: RED }), 244);

  var picOnLine = card(M.lineSvg(352000, HP, { y: 4, low: 300000, zones: false, midLabel: false,
    pins: [{ n: 325000, color: BLUE, level: 1 }, { n: 352000, color: RED }] }) +
    '<text x="200" y="196" text-anchor="middle" font-size="32" font-weight="800"><tspan fill="' + BLUE + '">325 000</tspan><tspan fill="' + INK + '"> &lt; </tspan><tspan fill="' + RED + '">352 000</tspan></text>', 214);

  /* ---------- chain 2: rounding to the hundred thousands ---------- */
  var picRoundDown = card(M.lineSvg(3420000, HP, { y: 8, arrow: true, result: true }), 160);
  var picRoundUp = card(M.lineSvg(3452000, HP, { y: 8, arrow: true, result: true }), 160);
  var picDigitRule = card((function () {
    var r = digitsRow(3452000, 200, 62, 46, function (i) { return i === 2 ? RED : INK; });
    var x4 = r.x[1], x5 = r.x[2];
    return '<rect class="digit-frame" x="' + (x4 - 16).toFixed(1) + '" y="20" width="32" height="56" rx="6" fill="' + HI + '" stroke="#ca8a04" stroke-width="3"/>' + r.svg +
      arrow(x5, 84, x5, 108, RED, 4) + T(200, 134, 'chữ số 5: làm tròn lên', 'digit 5: round up', { size: 22, weight: 800, fill: RED }) +
      num(200, 212, '3 500 000', 38, GREEN);
  })(), 232);
  var picZones = card(M.lineSvg(3400000, HP, { y: 48, pins: [], digits: true }) +
    T(135, 28, 'xuống', 'down', { size: 22, weight: 800, fill: BLUE }) + T(265, 28, 'lên', 'up', { size: 22, weight: 800, fill: ORANGE }), 200);

  var picLastDigit = card(M.lineSvg(2130009, HP, { y: 4, arrow: true, result: true }) +
    num(92, 198, '2 200 000', 28, RED) + cross(164, 176, 0.7) + num(268, 198, '2 100 000', 28, GREEN) + tick(340, 182, 0.7), 218);
  var picCarry = card(M.lineSvg(2960000, HP, { y: 4, arrow: true, result: true }) +
    T(200, 176, '10 trăm nghìn = 1 triệu', '10 hundred thousands = 1 million', { size: 21, weight: 800, fill: INK }) +
    num(200, 240, '2 960 000 → 3 000 000', 28, GREEN), 258);
  var picCheckRound = card(M.lineSvg(6350000, HP, { y: 8 }), 160);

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
  function neighborsPic(n) {   // n in the middle, the number before (−1) and the next number (+1) below it
    return card(nbBox(120, 14, 160, n, INK) +
      arrow(150, 74, 100, 120, BLUE, 4) + num(98, 98, '−1', 24, BLUE) + arrow(250, 74, 300, 120, ORANGE, 4) + num(304, 98, '+1', 24, ORANGE) +
      nbBox(20, 126, 160, n - 1, BLUE) + nbBox(220, 126, 160, n + 1, ORANGE) +
      T(100, 208, 'số liền trước', 'number before', { size: 22, weight: 800, fill: BLUE }) + T(300, 208, 'số liền sau', 'next number', { size: 22, weight: 800, fill: ORANGE }), 252);
  }
  var picNeighbors = neighborsPic(700000);          // chain: other numbers than question p-next
  var picNeighborsMillion = neighborsPic(1000000);  // review card, after the questions
  var picNoEnd = card(nbBox(100, 12, 200, 9999999, INK) + arrow(200, 70, 200, 100, GREEN, 4) + num(232, 92, '+1', 24, GREEN) +
    nbBox(100, 106, 200, 10000000, INK) + arrow(200, 164, 200, 194, GREEN, 4) + num(232, 186, '+1', 24, GREEN) + num(200, 226, '…', 36, MUTED), 240);
  var picZero = card(ray(104, 0, 6, 120, 48) +
    '<circle cx="52" cy="104" r="20" fill="#fff" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="5 4"/>' + cross(37, 89, 1) +
    T(200, 30, 'trước số 0 không có số nào', 'nothing comes before 0', { size: 21, weight: 800, fill: RED }), 164);

  /* ---------- apply: connect place-value board (no answer shown; both boards look the same) ---------- */
  function boardBox(x, y, w, s, fill, ink) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="38" rx="7" fill="' + fill + '" stroke="' + ink + '" stroke-width="2.5"/>' + num(x + w / 2, y + 28, s, 26, ink);
  }
  function boardRow(y, a, b, c) {
    return boardBox(30, y, 96, a, '#ede9fe', '#6d28d9') + boardBox(148, y, 104, b, '#dbeafe', BLUE) + boardBox(274, y, 96, c, '#ffedd5', ORANGE);
  }
  var picConnectBoard = card(
    '<rect class="board" x="16" y="14" width="368" height="110" rx="12" fill="#fff" stroke="' + MUTED + '" stroke-width="3"/>' +
    T(200, 42, 'Bảng hàng: số viết bằng chữ', 'Place board: word number', { size: 21, weight: 800, fill: INK }) + boardRow(76, '?', '? ? ?', '? ? ?') +
    num(200, 157, '?', 32, RED) +
    '<rect class="board" x="16" y="170" width="368" height="110" rx="12" fill="#fff" stroke="' + MUTED + '" stroke-width="3"/>' + boardRow(182, '4', '050', '000') +
    T(78, 246, 'triệu', 'millions', { size: 21, weight: 800, fill: '#6d28d9' }) +
    T(200, 246, 'nghìn', 'thousands', { size: 21, weight: 800, fill: BLUE }) +
    T(322, 246, 'đơn vị', 'ones', { size: 21, weight: 800, fill: ORANGE }), 296);

  /* ---------- summary map ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 676" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="676" fill="#f8fafc"/>';
    s += '<rect x="50" y="10" width="300" height="64" rx="28" fill="#ede9fe" stroke="#7c3aed" stroke-width="4"/>' + T(200, 35, 'So sánh và làm tròn', 'Compare and round', { size: 22, weight: 800, fill: '#6d28d9' });
    function panel(y, title, inner, stroke) {
      return '<rect x="10" y="' + y + '" width="380" height="134" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + T(200, y + 28, title[0], title[1], { size: 21, weight: 800, fill: INK }) + inner;
    }
    s += panel(84, ['Nhiều chữ số hơn thì lớn hơn', 'More digits: bigger'], num(200, 190, '9 999 &lt; 10 000', 36, INK), BLUE);
    s += panel(232, ['So từ trái sang phải', 'Compare from the left'],
      '<text x="200" y="338" text-anchor="middle" font-size="34" font-weight="800" fill="' + INK + '">3<tspan fill="' + RED + '">5</tspan>2 000 &gt; 3<tspan fill="' + RED + '">2</tspan>5 000</text>', RED);
    s += panel(380, ['Làm tròn: nhìn hàng liền sau', 'Round: look at the next place'],
      '<text x="200" y="486" text-anchor="middle" font-size="30" font-weight="800" fill="' + INK + '">3 4<tspan fill="' + RED + '">5</tspan>2 000 → <tspan fill="' + GREEN + '">3 500 000</tspan></text>', GREEN);
    s += panel(528, ['Dãy số tự nhiên kéo dài mãi', 'Natural numbers never end'], num(200, 634, '0; 1; 2; 3; …', 36, INK), ORANGE);
    return s + '</svg>';
  })();

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm4-compare-round',
    version: 4,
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
        scenario: q('Nam nói: “9 999 lớn hơn 10 000, vì 9 lớn hơn 1.” Lan lại bảo 10 000 lớn hơn.', 'Nam says: “9 999 is bigger than 10 000, because 9 is bigger than 1.” Lan says 10 000 is bigger.'),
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
            prompt: q('Con điền dấu nào vào chỗ trống: 6 208 000 … 6 190 000?', 'Which sign goes in the gap: 6 208 000 … 6 190 000?'),
            figure: { svg: card(M.columnsSvg(6208000, 6190000, { y: 12, hi: false }), 152), alt: q('6 208 000 viết trên 6 190 000 theo cột.', '6 208 000 above 6 190 000 in columns.') },
            options: [
              { text: q('>', '>'), correct: true, feedback: q('Đúng rồi. Hàng triệu bằng nhau, đến hàng trăm nghìn thì 2 > 1.', 'Yes. The millions match, and in the hundred thousands 2 > 1.') },
              { text: q('<', '<'), feedback: q('Con dừng ở cặp chữ số khác nhau đầu tiên nhé. Chữ số 9 đứng sau nên chưa cần xét.', 'Stop at the first pair of digits that differ. The 9 comes later, so it does not matter yet.') },
              { text: q('=', '='), feedback: q('Con so lại từng hàng từ trái sang: hai số khác nhau ở hàng trăm nghìn.', 'Compare place by place from the left: they differ in the hundred thousands.') }
            ],
            explain: q('Hàng triệu cùng là 6. Hàng trăm nghìn: 2 > 1, nên 6 208 000 > 6 190 000.', 'Both have 6 millions. Hundred thousands: 2 > 1, so 6 208 000 > 6 190 000.') } },
          { type: 'callout', kind: 'myth', text: q('**“9 999 > 10 000 vì 9 lớn hơn 1.”** Sai rồi. 9 999 có 4 chữ số, 10 000 có 5 chữ số. 9 999 thêm 1 mới được 10 000.', '**“9 999 > 10 000 because 9 is bigger than 1.”** Wrong. 9 999 has 4 digits and 10 000 has 5. You add 1 to 9 999 to get 10 000.') },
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
            prompt: q('Làm tròn số 6 350 000 đến hàng trăm nghìn thì được số nào?', 'Round 6 350 000 to the hundred thousands.'),
            figure: { svg: picCheckRound, alt: q('Tia số từ 6 300 000 đến 6 400 000, chấm đỏ 6 350 000 đứng đúng điểm giữa.', 'A number line from 6 300 000 to 6 400 000; the red dot 6 350 000 is exactly on the middle.') },
            options: [
              { text: q('6 400 000', '6 400 000'), correct: true, feedback: q('Chính xác. Chữ số hàng chục nghìn là 5, từ 5 trở lên thì làm tròn lên.', 'Yes! The ten thousands digit is 5; 5 or more rounds up.') },
              { text: q('6 300 000', '6 300 000'), feedback: q('Số này đứng đúng điểm giữa, chữ số hàng chục nghìn là 5. Gặp 5 thì làm tròn lên chứ không xuống.', 'It is exactly in the middle; the ten thousands digit is 5. A 5 rounds up, not down.') },
              { text: q('6 000 000', '6 000 000'), feedback: q('Con làm tròn đến hàng triệu mất rồi. Đề hỏi làm tròn đến hàng trăm nghìn.', 'That rounds to the millions. The question asks for the hundred thousands.') }
            ],
            explain: q('Chữ số hàng liền sau là 5 thì làm tròn lên.', 'If the next digit is 5, round up.') } },
          { type: 'callout', kind: 'myth', text: q('**“Làm tròn là nhìn chữ số cuối cùng.”** Sai. Làm tròn 2 130 009 đến hàng trăm nghìn thì nhìn chữ số hàng chục nghìn là 3, nên được 2 100 000.', '**“To round, look at the last digit.”** No. To round 2 130 009 to the hundred thousands, look at the ten thousands digit, 3, so you get 2 100 000.') },
          { type: 'figure', svg: picLastDigit,
            alt: q('Chấm đỏ 2 130 009 ở nửa trái của đoạn 2 100 000 đến 2 200 000. 2 200 000 bị gạch, 2 100 000 có dấu đúng.', 'The red dot 2 130 009 is in the left half between 2 100 000 and 2 200 000. 2 200 000 is crossed out; 2 100 000 has a tick.') },
          { type: 'callout', kind: 'myth', text: q('**“2 960 000 làm tròn đến hàng trăm nghìn là 2 000 000.”** Sai. Phải làm tròn lên. 9 trăm nghìn thêm 1 là 1 triệu, nên được 3 000 000.', '**“2 960 000 to the hundred thousands is 2 000 000.”** Wrong. It rounds up: 9 hundred thousands plus 1 make 1 million, so the answer is 3 000 000.') },
          { type: 'figure', svg: picCarry,
            alt: q('Chấm đỏ 2 960 000 ở nửa phải của đoạn 2 900 000 đến 3 000 000, mũi tên chỉ về 3 000 000. 10 trăm nghìn bằng 1 triệu.', 'The red dot 2 960 000 is in the right half between 2 900 000 and 3 000 000; the arrow points to 3 000 000. 10 hundred thousands make 1 million.') },
          { type: 'chain', title: q('Dãy số tự nhiên', 'The natural numbers'), items: [
            { svg: picRay, alt: q('Tia số có các chấm 0, 1, 2, …, 10 cách đều nhau, mũi tên đi tiếp sang phải.', 'A number line with evenly spaced dots 0, 1, 2, ..., 10 and an arrow going on to the right.'),
              text: q('Các số tự nhiên xếp từ bé đến lớn là dãy số tự nhiên.', 'The natural numbers in order from smallest make the sequence of natural numbers.') },
            { svg: picNeighbors, alt: q('Ở giữa là 700 000. Bớt 1 được 699 999, là số liền trước. Thêm 1 được 700 001, là số liền sau.', '700 000 is in the middle. Take 1 away: 699 999, the number before. Add 1: 700 001, the next number.'),
              text: q('Thêm 1 được số liền sau, bớt 1 được số liền trước.', 'Add 1 to get the next number; take 1 away to get the one before.') },
            { svg: picNoEnd, alt: q('9 999 999 thêm 1 được 10 000 000, thêm 1 nữa, cứ thế mãi.', '9 999 999 plus 1 is 10 000 000, plus 1 again, and so on forever.'),
              text: q('Số nào thêm 1 cũng lớn hơn, nên không có số lớn nhất.', 'Any number plus 1 is bigger, so there is no biggest number.') },
            { svg: picZero, alt: q('Tia số bắt đầu từ 0. Bên trái số 0 là một vòng tròn trống bị gạch.', 'A number line starting at 0. Left of 0 is an empty circle, crossed out.'),
              text: q('Trước 0 không có số tự nhiên nào, nên 0 là số bé nhất.', 'No natural number comes before 0, so 0 is the smallest.') }
          ] },
          { type: 'check', question: { id: 'c-next', type: 'mcq',
            prompt: q('Số liền trước của 100 000 là số nào?', 'What is the number right before 100 000?'),
            options: [
              { text: q('99 999', '99 999'), correct: true, feedback: q('Giỏi lắm. 100 000 bớt 1 được 99 999, số mới có 5 chữ số.', 'Well done! 100 000 minus 1 is 99 999, a 5-digit number.') },
              { text: q('100 001', '100 001'), feedback: q('100 001 là số liền sau, vì con đã thêm 1. Số liền trước phải bớt 1.', '100 001 is the next number: you added 1. The number before is 1 less.') },
              { text: q('99 990', '99 990'), feedback: q('Con bớt tới 10 đơn vị rồi. Số liền trước chỉ kém đúng 1 đơn vị thôi.', 'You subtracted 10. The number right before is only 1 less.') }
            ],
            explain: q('Số liền trước = số đó bớt 1.', 'Number before = the number minus 1.') } },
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
            prompt: q('Mực che mất hai chữ số: ■8 765 và 1■2 345. Số nào lớn hơn?', 'Ink hides two digits: ■8 765 and 1■2 345. Which number is bigger?'),
            options: [
              { text: q('1■2 345', '1■2 345'), correct: true, feedback: q('Đúng rồi. Số này có 6 chữ số, số kia có 5. Chữ số bị che là mấy cũng vậy.', 'Yes. It has 6 digits and the other has 5, whatever the hidden digits are.') },
              { text: q('■8 765', '■8 765'), feedback: q('Con đếm số chữ số của mỗi số, đếm cả ô bị che.', 'Count the digits in each number, including the hidden one.') },
              { text: q('Chưa so được vì bị che', 'Cannot tell, digits are hidden'), feedback: q('Con thử thay ô che bằng 9 rồi bằng 1 xem kết quả có đổi không.', 'Try 9, then 1, in the hidden spot. Does the answer change?') }
            ],
            explain: q('■8 765 có 5 chữ số, 1■2 345 có 6 chữ số. Số có nhiều chữ số hơn thì lớn hơn, không cần biết chữ số bị che.', '■8 765 has 5 digits and 1■2 345 has 6. More digits means bigger, so the hidden digits do not matter.') },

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
            prompt: q('Xếp bốn số từ bé đến lớn.', 'Put the four numbers in order, smallest first.'),
            items: [
              { text: q('9 980', '9 980') },
              { text: q('76 050', '76 050') },
              { text: q('76 500', '76 500') },
              { text: q('765 000', '765 000') }
            ],
            wrongFeedback: q('Con đếm số chữ số trước. Hai số có cùng số chữ số thì so từ trái sang phải.', 'Count the digits first. If two numbers have the same count, compare from the left.'),
            explain: q('9 980 < 76 050 < 76 500 < 765 000.', '9 980 < 76 050 < 76 500 < 765 000.') },

          { id: 'p-carry-error', type: 'mcq', kind: 'find-error',
            prompt: q('Làm tròn 8 970 000 đến hàng trăm nghìn, Tú viết 8 900 000 vì “9 không tăng được nữa”. Phải sửa thành số nào?', 'Rounding 8 970 000 to the hundred thousands, Tu writes 8 900 000 because “9 cannot go up”. What should it be?'),
            options: [
              { text: q('9 000 000', '9 000 000'), correct: true, feedback: q('Đúng rồi. 9 trăm nghìn thêm 1 trăm nghìn là 10 trăm nghìn, tức là thêm 1 triệu.', 'Yes. 9 hundred thousands plus 1 more is 10 hundred thousands, which makes 1 million more.') },
              { text: q('8 000 000', '8 000 000'), feedback: q('Số này bé hơn cả số của Tú. Chữ số hàng chục nghìn là 7 thì phải làm tròn lên.', 'This is even smaller than Tu’s number. The ten thousands digit is 7, so round up.') },
              { text: q('9 900 000', '9 900 000'), feedback: q('Con đã tăng hàng triệu nhưng quên đổi 9 trăm nghìn thành 0 trăm nghìn.', 'You raised the millions but forgot to change the 9 hundred thousands to 0.') }
            ],
            explain: q('8 970 000 nằm giữa 8 900 000 và 9 000 000, gần 9 000 000 hơn.', '8 970 000 lies between 8 900 000 and 9 000 000, and is closer to 9 000 000.') },

          { id: 'p-middle', type: 'mcq', kind: 'what-if',
            prompt: q('Làm tròn một số tự nhiên đến hàng trăm nghìn thì được 1 800 000. Số đó bé nhất có thể là số nào?', 'A whole number rounds to 1 800 000 (hundred thousands). What is the smallest it could be?'),
            options: [
              { text: q('1 750 000', '1 750 000'), correct: true, feedback: q('Đúng rồi. Chữ số hàng chục nghìn là 5 nên làm tròn lên 1 800 000.', 'Yes. The ten thousands digit is 5, so it rounds up to 1 800 000.') },
              { text: q('1 749 999', '1 749 999'), feedback: q('Chữ số hàng chục nghìn là 4 nên số này làm tròn xuống 1 700 000.', 'The ten thousands digit is 4, so this rounds down to 1 700 000.') },
              { text: q('1 800 000', '1 800 000'), feedback: q('Số này làm tròn đúng, nhưng còn số bé hơn cũng làm tròn thành 1 800 000.', 'This does round correctly, but smaller numbers also round to 1 800 000.') }
            ],
            explain: q('1 750 000 là số bé nhất được làm tròn lên 1 800 000. Bớt đi 1 là 1 749 999, đã làm tròn xuống 1 700 000.', '1 750 000 is the smallest number that rounds up to 1 800 000. One less, 1 749 999, rounds down to 1 700 000.') },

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
            prompt: q('Một video đang có 999 999 lượt xem. Thêm 1 lượt nữa thì được bao nhiêu lượt?', 'A video has 999 999 views. After 1 more view, how many are there?'),
            answer: 1000000, tolerance: 0,
            commonErrors: [
              { value: 999998, feedback: q('Con bớt 1 mất rồi. Thêm 1 lượt xem thì số phải lớn hơn.', 'You took 1 away. One more view makes the number bigger.') },
              { value: 100000, feedback: q('Con viết thiếu một chữ số 0. 999 999 thêm 1 được 1 triệu, có 7 chữ số.', 'One zero is missing. 999 999 plus 1 is 1 million, with 7 digits.') },
              { value: 10000000, feedback: q('Con viết thừa một chữ số 0. 999 999 thêm 1 được 1 triệu, có 7 chữ số.', 'One zero too many. 999 999 plus 1 is 1 million, with 7 digits.') }
            ],
            wrongFeedback: q('Con thêm 1 vào hàng đơn vị. Mỗi hàng đủ 10 thì nhớ 1 sang hàng bên trái.', 'Add 1 to the ones. Each place that reaches 10 carries 1 to the left.'),
            explain: q('999 999 + 1 = 1 000 000.', '999 999 + 1 = 1 000 000.') },

          { id: 'p-biggest', type: 'mcq', kind: 'explain',
            prompt: q('Lan nói một số tự nhiên trước, Minh nói sau. Ai nói số lớn hơn thì thắng. Minh có cách luôn thắng không?', 'Lan says a natural number first, then Minh. The bigger number wins. Can Minh always win?'),
            options: [
              { text: q('Có, nói số liền sau số của Lan', 'Yes, say the next number after Lan’s'), correct: true, feedback: q('Đúng rồi. Số nào cũng có số liền sau, nên không có số tự nhiên lớn nhất.', 'Yes. Every number has a next one, so there is no biggest natural number.') },
              { text: q('Có, lần nào cũng nói 999 999 999', 'Yes, say 999 999 999 every time'), feedback: q('Nếu Lan nói 1 000 000 000 thì Minh thua.', 'If Lan says 1 000 000 000, Minh loses.') },
              { text: q('Không, nếu Lan nói 1 000 000 000', 'No, not if Lan says 1 000 000 000'), feedback: q('Con thử thêm 1 vào 1 000 000 000 xem được số nào.', 'Try adding 1 to 1 000 000 000. What do you get?') }
            ],
            explain: q('Lan nói số nào thì Minh cũng thêm 1 được. Vì thế không có số tự nhiên lớn nhất.', 'Whatever Lan says, Minh can add 1. So there is no biggest natural number.') }
        ]
      },

      apply: {
        intro: q('Giá tiền, số dân hay quãng đường thường là những số lớn nên người ta hay so sánh và làm tròn. Con thử làm nhé.', 'Prices, populations and distances are often big numbers. People compare and round them all the time. Try these.'),
        questions: [
          { id: 'a-connect', type: 'mcq', kind: 'connect',
            figure: { svg: picConnectBoard, alt: q('Hai bảng hàng có ba lớp triệu, nghìn, đơn vị. Bảng trên để dấu hỏi cho số viết bằng chữ; bảng dưới ghi 4 ở lớp triệu, 050 ở lớp nghìn, 000 ở lớp đơn vị.', 'Two place-value boards with millions, thousands and ones periods. The top board has question marks for the word number; the bottom board shows 4, 050, 000.') },
            prompt: q('Viết số “bốn triệu không trăm linh năm nghìn” rồi so với 4 050 000. Số nào lớn hơn?', 'Write “four million five thousand” in digits and compare with 4 050 000. Which is bigger?'),
            options: [
              { text: q('4 050 000', '4 050 000'), correct: true, feedback: q('Đúng rồi. Số viết bằng chữ là 4 005 000. Ở hàng chục nghìn, 5 > 0.', 'Yes. The number in words is 4 005 000. In the ten thousands, 5 > 0.') },
              { text: q('Số viết bằng chữ', 'The number in words'), feedback: q('Con viết lại: lớp nghìn là “không trăm linh năm”, tức là 005.', 'Write it again: the thousands group is five, so it is 005.') },
              { text: q('Hai số bằng nhau', 'They are equal'), feedback: q('Con xem chữ số 5 đứng ở hàng nào trong mỗi số.', 'Check which place the 5 is in for each number.') }
            ],
            explain: q('Bốn triệu không trăm linh năm nghìn là 4 005 000. Vì 5 chục nghìn > 0 chục nghìn nên 4 050 000 lớn hơn.', 'Four million five thousand is 4 005 000. 5 ten thousands > 0 ten thousands, so 4 050 000 is bigger.') },

          { id: 'a-news', type: 'mcq', kind: 'real-world',
            prompt: q('Một thành phố có 1 236 000 người. Báo viết “khoảng 1 200 000 người”. Báo đã làm tròn đến hàng nào?', 'A city has 1 236 000 people. The paper says “about 1 200 000 people”. Which place did it round to?'),
            options: [
              { text: q('Hàng trăm nghìn', 'Hundred thousands'), correct: true, feedback: q('Chính xác. Chữ số hàng chục nghìn là 3, bé hơn 5, nên làm tròn xuống 1 200 000.', 'Exactly. The ten thousands digit is 3, less than 5, so it rounds down to 1 200 000.') },
              { text: q('Hàng chục nghìn', 'Ten thousands'), feedback: q('Làm tròn đến hàng chục nghìn thì được 1 240 000, vì chữ số hàng nghìn là 6.', 'To the ten thousands it would be 1 240 000, because the thousands digit is 6.') },
              { text: q('Hàng triệu', 'Millions'), feedback: q('Làm tròn đến hàng triệu thì được 1 000 000. Báo vẫn còn giữ chữ số 2 ở hàng trăm nghìn.', 'To the millions it would be 1 000 000. The paper still keeps the 2 in the hundred thousands.') }
            ],
            explain: q('1 200 000 là số tròn trăm nghìn gần 1 236 000 nhất.', '1 200 000 is the round hundred thousand nearest to 1 236 000.') },

          { id: 'a-bikes', type: 'mcq', kind: 'real-world',
            prompt: q('Xe đạp giá 2 430 000 đồng. Mẹ làm tròn đến hàng trăm nghìn rồi mang đúng số tiền đó. Khi trả thì sao?', 'A bike costs 2 430 000 dong. Mum rounds the price to the hundred thousands and brings exactly that. What happens when she pays?'),
            options: [
              { text: q('Thiếu 30 000 đồng', 'She is 30 000 dong short'), correct: true, feedback: q('Đúng rồi. Mẹ mang 2 400 000 đồng vì đã làm tròn xuống.', 'Yes. She brings 2 400 000 dong because the price was rounded down.') },
              { text: q('Vừa đủ tiền trả', 'She has exactly enough'), feedback: q('Số làm tròn chỉ gần đúng. Con so nó với giá thật.', 'A rounded number is only close. Compare it with the real price.') },
              { text: q('Thừa 70 000 đồng', 'She has 70 000 dong left over'), feedback: q('Con đã làm tròn lên 2 500 000. Chữ số hàng chục nghìn là 3 thì làm tròn lên hay xuống?', 'You rounded up to 2 500 000. The ten thousands digit is 3: up or down?') }
            ],
            explain: q('2 430 000 làm tròn thành 2 400 000, thiếu 30 000 đồng. Khi mang tiền đi mua, nên làm tròn lên cho đủ.', '2 430 000 rounds to 2 400 000, which is 30 000 dong short. When carrying money to shop, round up to be safe.') },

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
            figure: { svg: picNeighborsMillion, alt: q('999 999, 1 000 000 và 1 000 001.', '999 999, 1 000 000 and 1 000 001.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
