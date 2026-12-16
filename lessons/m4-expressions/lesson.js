/* [Opus] m4-expressions - Biểu thức chứa chữ (lớp 4). Original text and figures.
 * Every calculation written in this file is the output of the widget model (M.line / M.evaluate) for those numbers.
 * Counted picture parts (see widgets.js): <circle class="apple">, <path class="bag" data-letter>, <rect class="cell">,
 * <g class="match">, <g class="match-row" data-n>, <path class="edge-on"> / <path class="edge-off">, <ellipse class="plate">. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m4-expressions/value-machine'].model;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', DORANGE = '#c2410c', PURPLE = '#6d28d9';
  var A = M.LETTER_INK.a, B = M.LETTER_INK.b;

  function tick(x, y, k) { k = k || 1; return '<path d="M' + x + ',' + y + ' l' + 12 * k + ',' + 14 * k + ' l' + 24 * k + ',-' + 30 * k + '" fill="none" stroke="' + GREEN + '" stroke-width="' + 7 * k + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, k) { k = k || 1; var d = 30 * k; return '<path d="M' + x + ',' + y + ' l' + d + ',' + d + ' M' + (x + d) + ',' + y + ' l-' + d + ',' + d + '" stroke="' + RED + '" stroke-width="' + 7 * k + '" stroke-linecap="round"/>'; }
  function num(x, y, s, size, fill, anchor) {   // numbers and expressions: the same in both languages, one line
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + size + '" font-weight="800" fill="' + (fill || INK) + '">' + s + '</text>';
  }
  /* a child (copied from m4-fractions kidSvg, without the letter): (cx, cy) = middle of the shirt, s = scale */
  function kid(cx, cy, shirt, hair, s) {
    var x = function (d) { return +(cx + d * s).toFixed(1); }, y = function (d) { return +(cy + d * s).toFixed(1); }, f = function (v) { return +(v * s).toFixed(1); };
    return '<g class="kid">' +
      '<path d="M' + x(-6) + ',' + y(24) + ' L' + x(-7) + ',' + y(36) + ' M' + x(6) + ',' + y(24) + ' L' + x(7) + ',' + y(36) + '" stroke="' + INK + '" stroke-width="' + f(4) + '" stroke-linecap="round"/>' +
      '<rect x="' + x(-17) + '" y="' + y(-6) + '" width="' + f(34) + '" height="' + f(32) + '" rx="' + f(10) + '" fill="' + shirt + '" stroke="' + INK + '" stroke-width="' + f(2.5) + '"/>' +
      '<circle cx="' + cx + '" cy="' + y(-20) + '" r="' + f(13) + '" fill="#fcd9b6" stroke="' + INK + '" stroke-width="' + f(2.5) + '"/>' +
      '<path d="M' + x(-13.5) + ',' + y(-22) + ' A' + f(13.5) + ',' + f(13.5) + ' 0 0 1 ' + x(13.5) + ',' + y(-22) + ' Z" fill="' + hair + '"/>' +
      '<circle cx="' + x(-4.5) + '" cy="' + y(-18) + '" r="' + f(1.9) + '" fill="' + INK + '"/><circle cx="' + x(4.5) + '" cy="' + y(-18) + '" r="' + f(1.9) + '" fill="' + INK + '"/>' +
      '<path d="M' + x(-5) + ',' + y(-13) + ' Q' + cx + ',' + y(-8) + ' ' + x(5) + ',' + y(-13) + '" fill="none" stroke="' + INK + '" stroke-width="' + f(2) + '" stroke-linecap="round"/></g>';
  }
  function bubble(x, y, w, h, tailX, text) {
    return '<path d="M' + (x + 12) + ',' + y + ' H' + (x + w - 12) + ' a12,12 0 0 1 12,12 V' + (y + h - 12) + ' a12,12 0 0 1 -12,12 H' + (tailX + 10) + ' L' + tailX + ',' + (y + h + 16) + ' L' + (tailX - 6) + ',' + (y + h) +
      ' H' + (x + 12) + ' a12,12 0 0 1 -12,-12 V' + (y + 12) + ' a12,12 0 0 1 12,-12 Z" fill="#fff" stroke="' + MUTED + '" stroke-width="3"/>' + num(x + w / 2, y + h / 2 + 12, text, 34, INK);
  }

  /* ---------- hook: two children, one expression, two answers ---------- */
  var picHook = card('<rect x="110" y="12" width="180" height="70" rx="10" fill="#065f46" stroke="#78350f" stroke-width="5"/>' + num(200, 61, '5 + a', 40, '#fff') +
    bubble(22, 96, 116, 52, 88, '= 8') + bubble(262, 96, 116, 52, 312, '= 12') +
    kid(80, 196, '#f472b6', '#3f2a1d', 1.3) + kid(320, 196, '#38bdf8', '#1f2937', 1.3) +
    num(200, 200, '?', 60, MUTED) + num(80, 268, 'Mai', 24, INK) + num(320, 268, 'Nam', 24, INK), 280);

  /* ---------- chain 1: a letter is a closed bag ---------- */
  function bagScene(count, bottom) {   // 5 apples + bag a; count null = closed bag
    return M.applesSvg(90, 110, 5) + num(172, 122, '+', 40, INK) + M.bagSvg(258, 112, 'a', count) + bottom;
  }
  var picBagClosed = card(bagScene(null, num(200, 218, '5 + a = ?', 32, INK)), 236);
  var picBag3 = card(bagScene(3, num(200, 218, M.line('five-plus-a', { a: 3 }), 30, INK)), 236);
  var picBag7 = card(bagScene(7, num(200, 218, M.line('five-plus-a', { a: 7 }), 30, INK)), 236);
  var VALUES = [1, 3, 7];
  var picTable = card((function () {
    var s = '<rect x="80" y="16" width="240" height="56" rx="10" fill="#dbeafe" stroke="' + A + '" stroke-width="3"/>' +
      '<path d="M200,16 V222" stroke="' + MUTED + '" stroke-width="3"/>' +
      '<text x="140" y="56" text-anchor="middle" font-size="32" font-weight="800" font-style="italic" fill="' + A + '">a</text>' + num(260, 56, '5 + a', 32, INK);
    VALUES.forEach(function (v, i) {
      var y = 72 + i * 50;
      s += '<rect x="80" y="' + y + '" width="240" height="50" fill="#fff" stroke="' + MUTED + '" stroke-width="2" fill-opacity="0"/>' +
        num(140, y + 37, String(v), 30, A) + num(260, y + 37, String(M.evaluate('five-plus-a', { a: v })), 30, GREEN);
    });
    return s;
  })(), 236);
  var picABC = card(M.pictureSvg('a-plus-b-plus-c', { a: 2, b: 3, c: 4 }) + num(200, 282, 'a + b + c = ' + M.evaluate('a-plus-b-plus-c', { a: 2, b: 3, c: 4 }), 30, INK), 300);

  /* ---------- chain 2: matchsticks, multiply before adding ---------- */
  var picMatch123 = card((function () {
    var s = '';
    [1, 2, 3].forEach(function (n, i) {
      var y = 18 + i * 76;
      s += M.matchRowSvg(n, 40, y, 40) + T(270, y + 30, M.matches(n) + ' que', M.matches(n) + ' sticks', { size: 26, weight: 800, fill: INK });
    });
    return s + num(362, 98, '+3', 28, GREEN) + num(362, 174, '+3', 28, GREEN);
  })(), 248);
  var GROUP = ['#f59e0b', '#0ea5e9'];
  var picMatchRule = card(M.matchRowSvg(4, 100, 20, 50, { first: '#78350f', colors: GROUP }) +
    '<text x="200" y="124" text-anchor="middle" font-size="32" font-weight="800"><tspan fill="#78350f">1</tspan> + <tspan fill="#d97706">3</tspan> + <tspan fill="#0284c7">3</tspan> + <tspan fill="#d97706">3</tspan> + <tspan fill="#0284c7">3</tspan></text>' +
    num(200, 176, '1 + n × 3', 36, DORANGE) +
    T(200, 214, 'n là số hình vuông', 'n is the number of squares', { size: 22, weight: 700, fill: MUTED }), 250);
  var picMatchCalc = card(M.matchRowSvg(4, 128, 14, 36) +
    tick(16, 92, 0.9) + num(64, 116, M.steps('1 + n × 3', { n: 4 }).slice(1).join(' = '), 26, GREEN, 'start') +
    cross(20, 146, 0.8) + num(64, 170, M.line('(1 + 4) × 3', {}), 26, RED, 'start') +
    T(200, 210, 'nhân trước, cộng sau', 'multiply first, then add', { size: 22, weight: 800, fill: MUTED }), 240);
  var picOrder = card((function () {
    var s = '', boxes = [['( )', '( )'], ['× :', '× ÷'], ['+ −', '+ −']], labels = [['ngoặc', 'brackets'], ['nhân, chia', 'times, divide'], ['cộng, trừ', 'plus, minus']];
    boxes.forEach(function (b, i) {
      var x = 16 + i * 130;
      s += '<rect x="' + x + '" y="30" width="108" height="104" rx="14" fill="#fff" stroke="' + PURPLE + '" stroke-width="3"/>' +
        '<circle cx="' + (x + 6) + '" cy="32" r="17" fill="' + PURPLE + '"/>' + num(x + 6, 41, String(i + 1), 24, '#fff') +
        T(x + 54, 88, b[0], b[1], { size: 40, weight: 800, fill: INK }) +
        T(x + 54, 166, labels[i][0], labels[i][1], { size: 22, weight: 800, fill: PURPLE });
      if (i < 2) s += arrow(x + 112, 82, x + 128, 82, MUTED, 4);
    });
    return s;
  })(), 210);

  /* ---------- chain 3: perimeter formulas on a grid (1 square = 1 cm) ---------- */
  var sq3 = M.shapeSvg(3, 3, { x: 64, y: 50, w: 120, h: 120 }, { top: '3 cm', left: '3 cm', maxCell: 40 });
  var picSq3 = card(sq3.svg + num(296, 92, '3 + 3 + 3 + 3', 24, INK) + num(296, 138, '= 3 × 4', 26, INK) + num(296, 184, '= ' + M.perimeterSquare(3) + ' cm', 28, DORANGE), 220);
  var sqA = M.shapeSvg(4, 4, { x: 50, y: 40, w: 120, h: 120 }, { top: 'a', left: 'a', right: 'a', bottom: 'a', maxCell: 30, size: 26, color: A });
  var picSqA = card(sqA.svg + num(300, 96, 'a + a + a + a', 24, INK) + num(300, 148, 'P = a × 4', 34, DORANGE), 220);
  var r53 = M.shapeSvg(5, 3, { x: 66, y: 46, w: 150, h: 120 }, { top: '5 cm', left: '3 cm', maxCell: 30 });
  var picRect53 = card(r53.svg + num(308, 92, '5 + 3 + 5 + 3', 24, INK) + num(308, 138, '= (5 + 3) × 2', 24, INK) + num(308, 184, '= ' + M.perimeterRect(5, 3) + ' cm', 28, DORANGE), 220);
  var rAB = M.shapeSvg(5, 3, { x: 125, y: 40, w: 150, h: 90 }, { top: 'a', bottom: 'a', left: 'b', right: 'b', maxCell: 30, size: 26, color: INK });
  var picRectAB = card(rAB.svg +
    num(200, 212, 'P = (a + b) × 2', 34, DORANGE), 236);
  var r62 = M.shapeSvg(6, 2, { x: 80, y: 36, w: 240, h: 100 }, { top: '6 cm', left: '2 cm', maxCell: 30 });
  var picRect62 = card(r62.svg, 150);

  /* ---------- myths ---------- */
  var picFence = card((function () {
    var L = M.shapeSvg(5, 3, { x: 40, y: 24, w: 130, h: 80 }, { border: 'fence', maxCell: 26 });
    var R = M.shapeSvg(5, 3, { x: 230, y: 24, w: 130, h: 80 }, { border: 'all', maxCell: 26 });
    return L.svg + R.svg + cross(178, 26, 0.7) + tick(366, 40, 0.7) +
      num(105, 146, M.steps('rect-no-brackets', { a: 5, b: 3 })[1] + ' = ' + M.evaluate('rect-no-brackets', { a: 5, b: 3 }), 22, RED) +
      num(295, 146, M.steps('rect', { a: 5, b: 3 })[1] + ' = ' + M.perimeterRect(5, 3), 22, GREEN) +
      T(105, 188, 'hở một cạnh', 'one side missing', { size: 22, weight: 800, fill: RED }) +
      T(295, 188, 'đủ 4 cạnh', 'all 4 sides', { size: 22, weight: 800, fill: GREEN });
  })(), 226);
  var pic53 = card((function () {
    var s = num(200, 40, '5 × a', 30, INK).replace('</text>', '') + '<tspan fill="' + MUTED + '">,  </tspan><tspan fill="' + A + '">a = 3</tspan></text>';
    [80, 200, 320].forEach(function (cx) {
      s += '<ellipse class="plate" cx="' + cx + '" cy="104" rx="54" ry="32" fill="#fff" stroke="' + MUTED + '" stroke-width="3"/>' + M.applesSvg(cx, 102, 5);
    });
    return s + tick(20, 160, 0.8) + num(60, 184, '5 × 3 = ' + M.evaluate('5 × a', { a: 3 }), 30, GREEN, 'start') +
      num(310, 184, '53', 34, RED) + cross(350, 160, 0.8) +
      T(140, 226, '5 lấy 3 lần', '5 taken 3 times', { size: 22, weight: 700, fill: MUTED });
  })(), 252);

  /* garden for the apply question: 8 m × 5 m, the orange border is the fence */
  var picGarden = card(M.shapeSvg(8, 5, { x: 100, y: 40, w: 200, h: 130 }, { top: '8 m', left: '5 m', maxCell: 24 }).svg, 196);

  /* ---------- summary: the whole lesson in four panels ---------- */
  var figMap = (function () {
    var H = 796, s = '<svg viewBox="0 0 400 ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + H + '" fill="#f8fafc"/>';
    s += '<rect x="70" y="10" width="260" height="56" rx="28" fill="#ede9fe" stroke="#7c3aed" stroke-width="4"/>' + T(200, 36, 'Biểu thức chứa chữ', 'Expressions with letters', { size: 24, weight: 800, fill: PURPLE });
    function panel(y, h, title, inner, stroke) {   // title (and its English line) take the top 62 units of each panel
      return '<rect x="10" y="' + y + '" width="380" height="' + h + '" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + T(200, y + 30, title[0], title[1], { size: 22, weight: 800, fill: INK }) + inner;
    }
    s += panel(78, 170, ['Chữ thay cho một số', 'A letter stands for a number'],
      M.bagSvg(110, 196, 'a', 3, { scale: 0.62 }) + num(260, 192, 'a = 3', 28, A) + num(260, 232, '5 + a = 8', 28, INK), A);
    var t = '';
    VALUES.forEach(function (v, i) {
      var x = 170 + i * 74;
      t += num(x, 342, String(v), 28, A) + num(x, 394, String(M.evaluate('five-plus-a', { a: v })), 28, GREEN);
    });
    s += panel(260, 160, ['Mỗi số, một giá trị', 'Each number, one value'],
      '<text x="96" y="342" text-anchor="middle" font-size="28" font-weight="800" font-style="italic" fill="' + A + '">a</text>' + num(96, 394, '5 + a', 28, INK) +
      '<path d="M40,358 H370" stroke="' + MUTED + '" stroke-width="2"/>' + t, GREEN);
    var o = '';
    [['( )', 30], ['×', 160], ['+', 290]].forEach(function (b, i) {
      o += '<rect x="' + b[1] + '" y="494" width="80" height="60" rx="12" fill="#fff" stroke="' + PURPLE + '" stroke-width="3"/>' + num(b[1] + 40, 536, b[0], 34, INK);
      if (i < 2) o += arrow(b[1] + 88, 524, b[1] + 122, 524, MUTED, 4);
    });
    s += panel(432, 150, ['Thứ tự tính', 'Order of steps'], o, PURPLE);
    var sq = M.shapeSvg(3, 3, { x: 40, y: 664, w: 60, h: 60 }, { maxCell: 20 }), rc = M.shapeSvg(4, 2, { x: 250, y: 674, w: 80, h: 40 }, { maxCell: 20 });
    s += panel(594, 190, ['Chu vi', 'Perimeter'],
      sq.svg + num(70, 764, 'a × 4', 26, DORANGE) + rc.svg + num(290, 764, '(a + b) × 2', 26, DORANGE), DORANGE);
    return s + '</svg>';
  })();

  /* ---------- Added 12/12/2026 (idea only from Illustrative Mathematics K–5, Grade 4, CC BY 4.0; words and pictures our own) ---------- */
  /* practice, after p-matches: n = 5 gives 1 + 5 × 3 = 16 (grey, known); an orange arrow turns the 5 into 6; the new line ends in "?". */
  var picMatchN6 = card(num(64, 66, 'n = 5', 24, MUTED) + num(112, 66, '→  1 + 5 × 3 = 16', 24, MUTED, 'start') +
    arrow(64, 84, 64, 128, DORANGE) +
    num(64, 160, 'n = 6', 24, '#1d4ed8') + num(112, 160, '→  1 + 6 × 3 = ?', 24, '#1d4ed8', 'start'));
  /* apply, after a-ticket: 3 notebooks marked a (price a thousand each), + one pen with a 12 thousand tag; "a = 8 → Total = ?".
   * The total (36) is not written. "Minh hoạ" marks the prices as made up. */
  var picShop = card((function () {
    var s = '';
    [28, 86, 144].forEach(function (x) {
      s += '<rect class="book" x="' + x + '" y="44" width="48" height="72" rx="5" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="3"/>' +
        '<line x1="' + (x + 8) + '" y1="44" x2="' + (x + 8) + '" y2="116" stroke="#1d4ed8" stroke-width="2"/>' + num(x + 28, 89, 'a', 26, A);
    });
    s += num(222, 92, '+', 32, INK);
    s += '<g class="pen"><rect x="252" y="72" width="92" height="16" rx="4" fill="#fdba74" stroke="' + DORANGE + '" stroke-width="2.5"/>' +
      '<path d="M344,72 L366,80 L344,88 Z" fill="#fde68a" stroke="' + DORANGE + '" stroke-width="2.5" stroke-linejoin="round"/></g>';
    s += T(306, 126, '12 nghìn', '12 thousand', { size: 22, weight: 800, fill: DORANGE });
    s += T(340, 28, 'Minh hoạ', 'Illustration', { size: 22, weight: 700, fill: MUTED });
    s += T(200, 196, 'a = 8 → Tổng = ?', 'a = 8 → Total = ?', { size: 24, weight: 800, fill: INK });
    return s;
  })(), 234);

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm4-expressions',
    version: 2,
    minutes: 25,
    summary: q('Một bạn tính 5 + a ra 8, bạn kia ra 12. Ai đúng? Con sẽ hiểu chữ trong biểu thức và cách tính chu vi bằng công thức.', 'One friend gets 8 for 5 + a, another gets 12. Who is right? Learn what a letter means and use perimeter formulas.'),

    terms: [
      { vi: 'biểu thức chứa chữ', en: 'expression with letters', note: q('biểu thức có chữ thay cho số, ví dụ 5 + a, a × 4', 'an expression where letters stand for numbers, like 5 + a or a × 4') },
      { vi: 'giá trị của biểu thức', en: 'value of the expression', note: q('số tính được sau khi thay chữ bằng số', 'the number you get after putting numbers in for the letters') },
      { vi: 'thay chữ bằng số', en: 'put a number in for a letter', note: q('viết số vào đúng chỗ của chữ, giữ nguyên các dấu', 'write the number where the letter was and keep every sign') },
      { vi: 'dấu ngoặc', en: 'brackets', note: q('( ): tính phần trong ngoặc trước', '( ): the part inside is worked out first') },
      { vi: 'chu vi', en: 'perimeter', note: q('độ dài đường bao quanh một hình, kí hiệu P', 'the length all the way round a shape, written P') },
      { vi: 'cạnh', en: 'side', note: q('hình vuông có 4 cạnh bằng nhau', 'a square has 4 equal sides') },
      { vi: 'chiều dài, chiều rộng', en: 'length, width', note: q('hai cạnh khác nhau của hình chữ nhật', 'the two different sides of a rectangle') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Làm quen và tính giá trị biểu thức chứa một chữ', en: 'Evaluating expressions with one letter variable' },
        url: 'https://www.youtube.com/watch?v=E0Sc70gZnfQ' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cách tính giá trị biểu thức có chứa hai chữ', en: 'How to evaluate expressions with two variables' },
        url: 'https://www.youtube.com/watch?v=26IWx5ZoeS8' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tính giá trị biểu thức có chứa ba chữ', en: 'Evaluating expressions with three variables' },
        url: 'https://www.youtube.com/watch?v=vNt9t3I64F0' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Tính giá trị biểu thức chứa chữ (tiếng Anh)', 'Evaluating expressions with letters for kids (English)'),
        url: search('evaluating expressions with variables for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Thứ tự thực hiện phép tính (tiếng Anh)', 'Order of operations for kids (English)'),
        url: search('order of operations for kids brackets') }
    ],

    steps: {
      hook: {
        scenario: q('Cô giáo viết lên bảng biểu thức 5 + a. Mai tính ra 8, còn Nam tính ra 12.', 'The teacher writes 5 + a on the board. Mai gets 8 and Nam gets 12.'),
        figure: { svg: picHook, alt: q('Bảng ghi 5 + a. Bạn Mai nói bằng 8, bạn Nam nói bằng 12. Ở giữa có dấu hỏi.', 'The board shows 5 + a. Mai says it equals 8, Nam says it equals 12. A question mark between them.') },
        prompt: q('Theo con, bạn nào sai?', 'Who do you think is wrong?'),
        options: [
          { text: q('Mai sai', 'Mai is wrong') },
          { text: q('Nam sai', 'Nam is wrong') },
          { text: q('Có thể cả hai đều đúng', 'Both may be right') }
        ],
        answer: 2,
        reveal: q('Cả hai bạn đều có thể đúng. Mai thay a = 3 nên tính ra 8, còn Nam thay a = 7 nên ra 12.\nTa có thể thay chữ a bằng nhiều số. Mỗi số cho một giá trị của biểu thức.', 'Both can be right. Mai put in a = 3 and got 8; Nam put in a = 7 and got 12.\nThe letter a can be many numbers. Each number gives one value of the expression.')
      },

      explore: {
        intro: q('Đây là **máy tính giá trị**. Con chọn một biểu thức, rồi bấm + hoặc − để đổi số cho a, b, c. Máy sẽ thay số và tính từng bước cho con xem.', 'This is the **value machine**. Choose an expression, then press + or − to change a, b, c. The machine puts the numbers in and works it out step by step.'),
        widget: 'm4-expressions/value-machine',
        tasks: [
          { id: 'many-values', auto: true, text: q('Chọn 5 + a rồi thử ba số khác nhau cho a. Mỗi lần con tính ra giá trị nào?', 'Choose 5 + a. Try three different numbers for a. What value do you get each time?') },
          { id: 'rect-16', auto: true, text: q('Chọn (a + b) × 2, đặt a = 5, b = 3. Chu vi hình chữ nhật là bao nhiêu?', 'Choose (a + b) × 2 with a = 5, b = 3. What is the perimeter of the rectangle?') },
          { id: 'fence-11', auto: true, text: q('Giữ a = 5, b = 3 rồi chọn a + b × 2. Vì sao kết quả nhỏ hơn?', 'Keep a = 5, b = 3 and choose a + b × 2. Why is the answer smaller?') },
          { id: 'square-24', auto: true, text: q('Chọn a × 4. Đổi a để chu vi hình vuông bằng 24 cm.', 'Choose a × 4. Change a so the square has a perimeter of 24 cm.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Chữ trong biểu thức giống một cái túi kín. Mở túi ra mới biết bên trong là số mấy.', 'A letter in an expression is like a closed bag. Open it to see which number is inside.') },
          { type: 'chain', title: q('Chữ thay cho một số', 'A letter stands for a number'), items: [
            { svg: picBagClosed, alt: q('5 quả táo cộng với một túi kín ghi chữ a. 5 + a = ?', '5 apples plus a closed bag marked a. 5 + a = ?'),
              text: q('Chữ a giống cái túi đóng kín. Trong túi là một số.', 'The letter a is like a closed bag. Inside is a number.') },
            { svg: picBag3, alt: q('Túi a mở ra có 3 quả táo. 5 + a = 5 + 3 = 8.', 'Bag a is open with 3 apples. 5 + a = 5 + 3 = 8.'),
              text: q('Mở túi thấy 3 quả, tức là a = 3.', 'The bag holds 3 apples, so a = 3.') },
            { svg: picBag7, alt: q('Túi a khác có 7 quả táo. 5 + a = 5 + 7 = 12.', 'Another bag a has 7 apples. 5 + a = 5 + 7 = 12.'),
              text: q('Túi khác có 7 quả. Lúc này a = 7.', 'Another bag holds 7. Now a = 7.') },
            { svg: picTable, alt: q('Bảng hai cột: a bằng 1, 3, 7 thì 5 + a bằng 6, 8, 12.', 'A table: when a is 1, 3, 7, 5 + a is 6, 8, 12.'),
              text: q('Thay a bằng một số, ta tính được **một giá trị của biểu thức**.', 'Put a number in for a and you get **one value of the expression**.') },
            { svg: picABC, alt: q('Ba túi a, b, c có 2, 3 và 4 quả táo. a + b + c = 9.', 'Three bags a, b, c with 2, 3 and 4 apples. a + b + c = 9.'),
              text: q('Biểu thức có thể chứa hai, ba chữ, mỗi chữ một túi.', 'An expression can have two or three letters, one bag each.') }
          ] },
          { type: 'check', question: { id: 'c-value', type: 'mcq',
            prompt: q('Với a = 4, biểu thức 5 + a có giá trị bằng bao nhiêu?', 'If a = 4, what is the value of 5 + a?'),
            options: [
              { text: q('9', '9'), correct: true, feedback: q('Đúng rồi. Thay a bằng 4 rồi cộng: 5 + 4 = 9.', 'Yes! Put 4 in for a and add: 5 + 4 = 9.') },
              { text: q('54', '54'), feedback: q('54 là viết số 5 và số 4 liền nhau. Giữa hai số có dấu + nên phải cộng: 5 + 4 = 9.', '54 is just 5 and 4 written side by side. There is a + sign between them, so add: 5 + 4 = 9.') },
              { text: q('20', '20'), feedback: q('20 là 5 × 4. Biểu thức có dấu cộng chứ không có dấu nhân, nên 5 + 4 = 9.', '20 is 5 × 4. The expression has a plus sign, not a times sign, so 5 + 4 = 9.') },
              { text: q('Không tính được', 'It cannot be worked out'), feedback: q('Tính được chứ. Đã biết a = 4 thì con thay vào là ra một giá trị của biểu thức.', 'It can. Once you know a = 4, put it in and you get a value of the expression.') }
            ],
            explain: q('Thay chữ bằng số, giữ nguyên các dấu, rồi tính.', 'Put the number in for the letter, keep the signs, then work it out.') } },
          { type: 'callout', kind: 'myth', text: q('**“Chữ a lúc nào cũng là một số cố định.”** Không phải. Con có thể thay a bằng nhiều số, mỗi số cho một giá trị của biểu thức.', '**“The letter a is always the same number.”** No. You can put in many different numbers for a. Each number gives one value of the expression.') },
          { type: 'chain', title: q('Que diêm: nhân trước, cộng sau', 'Matchsticks: multiply before adding'), items: [
            { svg: picMatch123, alt: q('Hàng 1 hình vuông cần 4 que, 2 hình vuông nối nhau cần 7 que, 3 hình vuông cần 10 que.', '1 square takes 4 sticks, 2 joined squares take 7, 3 squares take 10.'),
              text: q('Mỗi hình vuông mới chỉ cần thêm 3 que.', 'Each new square needs only 3 more sticks.') },
            { svg: picMatchRule, alt: q('4 hình vuông nối nhau: que đầu tô nâu, mỗi nhóm 3 que một màu. 1 + 3 + 3 + 3 + 3, viết gọn là 1 + n × 3.', '4 joined squares: the first stick is brown, each group of 3 has its own colour. 1 + 3 + 3 + 3 + 3, or 1 + n × 3.'),
              text: q('Có n hình vuông thì cần 1 + n × 3 que.', 'With n squares you need 1 + n × 3 sticks.') },
            { svg: picMatchCalc, alt: q('Với n = 4: 1 + 4 × 3 = 1 + 12 = 13 que, đúng. (1 + 4) × 3 = 15 là sai.', 'For n = 4: 1 + 4 × 3 = 1 + 12 = 13 sticks, right. (1 + 4) × 3 = 15 is wrong.'),
              text: q('Nhân trước, cộng sau: 1 + 4 × 3 = 13 que.', 'Multiply first, then add: 1 + 4 × 3 = 13 sticks.') },
            { svg: picOrder, alt: q('Ba bước: 1 là ngoặc, 2 là nhân, chia, 3 là cộng, trừ.', 'Three steps: 1 brackets, 2 multiply and divide, 3 add and subtract.'),
              text: q('Có ngoặc thì tính trong ngoặc trước. Rồi nhân, chia, sau đó cộng, trừ.', 'Brackets come first. Then multiply and divide, then add and subtract.') }
          ] },
          { type: 'chain', title: q('Công thức chu vi', 'Perimeter formulas'), items: [
            { svg: picSq3, alt: q('Hình vuông cạnh 3 cm trên lưới ô vuông. 3 + 3 + 3 + 3 = 3 × 4 = 12 cm.', 'A square with 3 cm sides on a grid. 3 + 3 + 3 + 3 = 3 × 4 = 12 cm.'),
              text: q('Hình vuông có 4 cạnh bằng nhau: 3 × 4 = 12 cm.', 'A square has 4 equal sides: 3 × 4 = 12 cm.') },
            { svg: picSqA, alt: q('Hình vuông có bốn cạnh đều ghi chữ a. a + a + a + a, tức là P = a × 4.', 'A square with a on all four sides. a + a + a + a, that is P = a × 4.'),
              text: q('Cạnh là a thì chu vi hình vuông là **P = a × 4**.', 'If the side is a, the perimeter of the square is **P = a × 4**.') },
            { svg: picRect53, alt: q('Hình chữ nhật 5 cm và 3 cm trên lưới. 5 + 3 + 5 + 3 = (5 + 3) × 2 = 16 cm.', 'A 5 cm by 3 cm rectangle on a grid. 5 + 3 + 5 + 3 = (5 + 3) × 2 = 16 cm.'),
              text: q('Hai cạnh dài, hai cạnh ngắn: (5 + 3) × 2 = 16 cm.', 'Two long sides, two short sides: (5 + 3) × 2 = 16 cm.') },
            { svg: picRectAB, alt: q('Hình chữ nhật có cạnh dài ghi a, cạnh ngắn ghi b. P = (a + b) × 2.', 'A rectangle with long sides a and short sides b. P = (a + b) × 2.'),
              text: q('Chiều dài a, chiều rộng b: **P = (a + b) × 2**.', 'Length a, width b: **P = (a + b) × 2**.') }
          ] },
          { type: 'check', question: { id: 'c-rect', type: 'mcq',
            prompt: q('Hình chữ nhật có chiều dài 6 cm, chiều rộng 2 cm. Chu vi là bao nhiêu?', 'A rectangle is 6 cm long and 2 cm wide. What is its perimeter?'),
            figure: { svg: picRect62, alt: q('Hình chữ nhật 6 cm và 2 cm trên lưới ô vuông, viền cam.', 'A 6 cm by 2 cm rectangle on a grid with an orange border.') },
            options: [
              { text: q('16 cm', '16 cm'), correct: true, feedback: q('Chính xác. Tính trong ngoặc trước: (6 + 2) × 2 = 8 × 2 = 16 cm.', 'Yes! Brackets first: (6 + 2) × 2 = 8 × 2 = 16 cm.') },
              { text: q('10 cm', '10 cm'), feedback: q('10 là 6 + 2 × 2, vì con nhân trước nên thiếu một cạnh dài. Phải tính trong ngoặc trước: (6 + 2) × 2.', '10 is 6 + 2 × 2: you multiplied first, so one long side is missing. Do the brackets first: (6 + 2) × 2.') },
              { text: q('12 cm', '12 cm'), feedback: q('12 là 6 × 2, tức là số ô vuông bên trong hình. Chu vi là đường viền quanh hình.', '12 is 6 × 2, the number of squares inside. The perimeter is the border all the way round.') },
              { text: q('8 cm', '8 cm'), feedback: q('8 là 6 + 2, mới đi được nửa vòng thôi. Con phải nhân 2 cho đủ bốn cạnh.', '8 is 6 + 2, only half way round. Multiply by 2 to get all four sides.') }
            ],
            explain: q('Với P = (a + b) × 2, con cộng chiều dài với chiều rộng trước rồi mới nhân 2.', 'P = (a + b) × 2: add length and width first, then multiply by 2.') } },
          { type: 'callout', kind: 'myth', text: q('**“(a + b) × 2 cũng là a + b × 2.”** Không phải. Bỏ ngoặc đi thì phải nhân trước, hàng rào sẽ hở một cạnh.', '**“(a + b) × 2 is the same as a + b × 2.”** No. Without brackets you multiply first, and the fence is missing one side.') },
          { type: 'figure', svg: picFence,
            alt: q('Hai hình chữ nhật 5 và 3. Hình trái chỉ viền 3 cạnh, cạnh dưới đứt nét đỏ: 5 + 3 × 2 = 11. Hình phải viền đủ 4 cạnh: (5 + 3) × 2 = 16.', 'Two 5 by 3 rectangles. Left: only 3 sides, the bottom is dashed red: 5 + 3 × 2 = 11. Right: all 4 sides: (5 + 3) × 2 = 16.') },
          { type: 'callout', kind: 'myth', text: q('**“a = 3 thì 5 × a = 53.”** Sai rồi. Thay a bằng 3 nhưng phải giữ dấu ×: 5 × 3 = 15.', '**“If a = 3, then 5 × a = 53.”** Wrong. Put 3 in for a but keep the × sign: 5 × 3 = 15.') },
          { type: 'figure', svg: pic53,
            alt: q('5 × a với a = 3: ba đĩa, mỗi đĩa 5 quả táo, tất cả 15 quả. 5 × 3 = 15 đúng, 53 sai.', '5 × a with a = 3: three plates of 5 apples, 15 apples in all. 5 × 3 = 15 is right, 53 is wrong.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ Biểu thức chứa chữ gồm bốn ô. Chữ thay cho một số: túi a có 3 quả, 5 + a = 8. Mỗi số, một giá trị: a bằng 1, 3, 7 thì 5 + a bằng 6, 8, 12. Thứ tự tính: ngoặc, rồi nhân, rồi cộng. Chu vi: hình vuông a × 4, hình chữ nhật (a + b) × 2.', 'A map of expressions with letters in four panels. A letter stands for a number: bag a holds 3, 5 + a = 8. Each number, one value: a = 1, 3, 7 gives 6, 8, 12. Order: brackets, then multiply, then add. Perimeter: square a × 4, rectangle (a + b) × 2.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picBag3, alt: q('Túi a có 3 quả: a = 3.', 'Bag a holds 3: a = 3.'), text: q('Chữ thay cho một số.', 'A letter stands for a number.') },
          { svg: picTable, alt: q('a bằng 1, 3, 7 thì 5 + a bằng 6, 8, 12.', 'a = 1, 3, 7 gives 5 + a = 6, 8, 12.'), text: q('Mỗi số thay vào cho một giá trị.', 'Each number put in gives one value.') },
          { svg: picOrder, alt: q('Ngoặc, rồi nhân chia, rồi cộng trừ.', 'Brackets, then multiply and divide, then add and subtract.'), text: q('Ngoặc trước, rồi nhân chia, rồi cộng trừ.', 'Brackets, then × and ÷, then + and −.') },
          { svg: picSqA, alt: q('Hình vuông cạnh a: P = a × 4.', 'Square with side a: P = a × 4.'), text: q('Hình vuông: P = a × 4.', 'Square: P = a × 4.') },
          { svg: picRectAB, alt: q('Hình chữ nhật cạnh a và b: P = (a + b) × 2.', 'Rectangle with sides a and b: P = (a + b) × 2.'), text: q('Hình chữ nhật: cộng hai cạnh, nhân 2.', 'Rectangle: add two sides, times 2.') },
          { svg: pic53, alt: q('5 × 3 = 15, không phải 53.', '5 × 3 = 15, not 53.'), text: q('Giữ dấu ×: 5 × 3 = 15.', 'Keep the × sign: 5 × 3 = 15.') }
        ],
        links: [
          { lesson: 'm3-perimeter-area', note: q('Ở lớp 3 con đã tính chu vi hình chữ nhật 4 cm, 3 cm là (4 + 3) × 2 = 14 cm. Bây giờ con viết chung cho mọi hình là P = (a + b) × 2.', 'In grade 3 you found the perimeter of a 4 cm by 3 cm rectangle: (4 + 3) × 2 = 14 cm. Now you write it for every rectangle: P = (a + b) × 2.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-abc', type: 'mcq', kind: 'explain',
            prompt: q('Tính giá trị của a + b + c với a = 2, b = 5, c = 4.', 'Find the value of a + b + c when a = 2, b = 5, c = 4.'),
            options: [
              { text: q('11', '11'), correct: true, feedback: q('Đúng lắm. Thay số vào từng chữ rồi cộng: 2 + 5 + 4 = 11.', 'Yes! Put in each number and add: 2 + 5 + 4 = 11.') },
              { text: q('7', '7'), feedback: q('7 là 2 + 5, con quên cộng thêm c = 4. Chữ nào trong biểu thức cũng phải thay số.', '7 is 2 + 5: you forgot to add c = 4. Every letter must get its number.') },
              { text: q('254', '254'), feedback: q('254 là viết ba số liền nhau. Giữa các số có dấu + nên phải cộng: 2 + 5 + 4 = 11.', '254 is the three numbers side by side. There are + signs between them, so add: 2 + 5 + 4 = 11.') },
              { text: q('40', '40'), feedback: q('40 là 2 × 5 × 4. Biểu thức chỉ có dấu cộng, không có dấu nhân.', '40 is 2 × 5 × 4. The expression has only plus signs, no times signs.') }
            ],
            explain: q('Thay từng chữ bằng số đã cho, giữ nguyên các dấu rồi tính.', 'Put in each letter’s number, keep the signs, then work it out.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Lan tính (a + b) × 2 với a = 7, b = 3 và viết: 7 + 3 × 2 = 13. Lan sai ở đâu?', 'Lan works out (a + b) × 2 with a = 7, b = 3 and writes: 7 + 3 × 2 = 13. What went wrong?'),
            options: [
              { text: q('Lan bỏ quên dấu ngoặc nên nhân trước', 'Lan lost the brackets, so multiplied first'), correct: true, feedback: q('Đúng vậy, mất ngoặc thì phải tính 3 × 2 trước. Viết đúng là (7 + 3) × 2 = 10 × 2 = 20.', 'Yes! Without brackets 3 × 2 comes first. It should be (7 + 3) × 2 = 10 × 2 = 20.') },
              { text: q('Lan tính đúng, kết quả là 13', 'Lan is right, the answer is 13'), feedback: q('Chưa đúng. 13 là 7 + 6, tức là mới lấy b nhân 2. Biểu thức có ngoặc nên phải cộng 7 + 3 trước.', 'Not quite. 13 is 7 + 6: only b was doubled. The expression has brackets, so 7 + 3 comes first.') },
              { text: q('Phải thay a = 3 và b = 7 mới đúng', 'She should put a = 3 and b = 7'), feedback: q('Đề cho a = 7, b = 3 nên Lan thay đúng chỗ. Lỗi nằm ở chỗ Lan làm mất dấu ngoặc.', 'The question says a = 7, b = 3, so Lan put them in the right places. The mistake is the missing brackets.') }
            ],
            explain: q('Khi thay số vào, con nhớ giữ nguyên cả dấu ngoặc: (7 + 3) × 2.', 'When you put numbers in, keep the brackets too: (7 + 3) × 2.') },

          { id: 'p-53', type: 'mcq', kind: 'find-error',
            prompt: q('Với a = 3, Huy viết 5 × a = 53. Giá trị đúng là bao nhiêu?', 'With a = 3, Huy writes 5 × a = 53. What is the right value?'),
            options: [
              { text: q('15', '15'), correct: true, feedback: q('Chuẩn rồi. Thay a bằng 3 và giữ dấu ×: 5 × 3 = 15.', 'Right! Put 3 in for a and keep the × sign: 5 × 3 = 15.') },
              { text: q('53', '53'), feedback: q('53 là viết số 5 cạnh số 3. Khi thay chữ bằng số, con phải giữ nguyên dấu ×: 5 × 3 = 15.', '53 puts 5 next to 3. The letter changes to a number but the × sign stays: 5 × 3 = 15.') },
              { text: q('8', '8'), feedback: q('8 là 5 + 3. Dấu trong biểu thức là dấu nhân, nên con phải nhân.', '8 is 5 + 3. The sign in the expression is ×, so you must multiply.') }
            ],
            explain: q('Khi thay chữ bằng số, con giữ nguyên các dấu phép tính.', 'When a letter becomes a number, the signs stay the same.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Hình vuông có cạnh a. Nếu cạnh dài thêm 1 cm thì chu vi dài thêm bao nhiêu?', 'A square has side a. If each side gets 1 cm longer, how much longer is the perimeter?'),
            options: [
              { text: q('4 cm', '4 cm'), correct: true, feedback: q('Giỏi lắm. Cả 4 cạnh đều dài thêm 1 cm, nên chu vi dài thêm 1 × 4 = 4 cm.', 'Great! All 4 sides grow by 1 cm, so the perimeter grows by 1 × 4 = 4 cm.') },
              { text: q('1 cm', '1 cm'), feedback: q('Hình vuông có 4 cạnh bằng nhau. Cạnh dài thêm thì cả 4 cạnh cùng dài thêm 1 cm.', 'A square has 4 equal sides. When the side grows, all 4 sides grow by 1 cm.') },
              { text: q('2 cm', '2 cm'), feedback: q('Con mới tính 2 cạnh. Hình vuông có 4 cạnh, cạnh nào cũng dài thêm 1 cm.', 'You only counted 2 sides. A square has 4 sides, and each grows by 1 cm.') }
            ],
            explain: q('Vì P = a × 4 nên khi a tăng thêm 1 thì P tăng thêm 4. Con thử trên máy tính giá trị xem, a = 5 được 20, còn a = 6 được 24.', 'P = a × 4: when a grows by 1, P grows by 4. Try it on the value machine: a = 5 gives 20, a = 6 gives 24.') },

          { id: 'p-classify', type: 'classify', kind: 'explain',
            prompt: q('Với a = 3, biểu thức nào có giá trị bằng 12?', 'When a = 3, which expressions are equal to 12?'),
            buckets: [ { id: 'twelve', label: q('Bằng 12', 'Equal to 12') }, { id: 'other', label: q('Không bằng 12', 'Not 12') } ],
            items: [
              { text: q('a × 4', 'a × 4'), bucket: 'twelve', feedback: q('3 × 4 = 12.', '3 × 4 = 12.') },
              { text: q('a + 9', 'a + 9'), bucket: 'twelve', feedback: q('3 + 9 = 12.', '3 + 9 = 12.') },
              { text: q('(a + 1) × 3', '(a + 1) × 3'), bucket: 'twelve', feedback: q('Tính trong ngoặc trước: (3 + 1) × 3 = 4 × 3 = 12.', 'Brackets first: (3 + 1) × 3 = 4 × 3 = 12.') },
              { text: q('15 − a', '15 − a'), bucket: 'twelve', feedback: q('15 − 3 = 12.', '15 − 3 = 12.') },
              { text: q('a + 1 × 3', 'a + 1 × 3'), bucket: 'other', feedback: q('Không có ngoặc nên nhân trước: 3 + 1 × 3 = 3 + 3 = 6.', 'No brackets, so multiply first: 3 + 1 × 3 = 3 + 3 = 6.') },
              { text: q('a × 5', 'a × 5'), bucket: 'other', feedback: q('3 × 5 = 15, không phải 12.', '3 × 5 = 15, not 12.') },
              { text: q('20 − a × 2', '20 − a × 2'), bucket: 'other', feedback: q('Nhân trước: 20 − 3 × 2 = 20 − 6 = 14.', 'Multiply first: 20 − 3 × 2 = 20 − 6 = 14.') }
            ],
            explain: q('Thay a = 3 vào từng biểu thức, nhớ tính trong ngoặc trước, rồi nhân chia trước, cộng trừ sau.', 'Put a = 3 into each one. Brackets first, then × and ÷ before + and −.') },

          { id: 'p-steps', type: 'order', kind: 'explain',
            prompt: q('Xếp các bước tính (a + b) × 2 với a = 4, b = 6 theo đúng thứ tự.', 'Put the steps for (a + b) × 2 with a = 4, b = 6 in the right order.'),
            items: [
              { text: q('(a + b) × 2', '(a + b) × 2') },
              { text: q('(4 + 6) × 2', '(4 + 6) × 2') },
              { text: q('10 × 2', '10 × 2') },
              { text: q('20', '20') }
            ],
            wrongFeedback: q('Trước hết con thay a = 4, b = 6 vào và giữ dấu ngoặc. Sau đó tính trong ngoặc, cuối cùng mới nhân 2.', 'First put in a = 4, b = 6 and keep the brackets. Then work out the brackets, and multiply by 2 last.'),
            explain: q('(a + b) × 2 = (4 + 6) × 2 = 10 × 2 = 20.', '(a + b) × 2 = (4 + 6) × 2 = 10 × 2 = 20.') },

          { id: 'p-matches', type: 'numeric', kind: 'compute',
            prompt: q('Xếp n hình vuông que diêm nối nhau cần 1 + n × 3 que. Với n = 5 thì cần bao nhiêu que?', 'A row of n joined matchstick squares needs 1 + n × 3 sticks. How many sticks for n = 5?'),
            figure: { svg: picMatchRule, alt: q('4 hình vuông que diêm nối nhau: 1 + 3 + 3 + 3 + 3, tức là 1 + n × 3.', '4 joined matchstick squares: 1 + 3 + 3 + 3 + 3, that is 1 + n × 3.') },
            answer: 16, tolerance: 0, unit: q('que', 'sticks'),
            commonErrors: [
              { value: 18, feedback: q('18 là (1 + 5) × 3, tức là con đã cộng trước. Không có ngoặc thì phải nhân trước: 1 + 15 = 16.', '18 is (1 + 5) × 3: you added first. With no brackets, multiply first: 1 + 15 = 16.') },
              { value: 15, feedback: q('15 là 5 × 3, con quên que đầu tiên ở bên trái.', '15 is 5 × 3: you forgot the first stick on the left.') },
              { value: 20, feedback: q('20 là 5 × 4, đó là khi mỗi hình vuông đứng riêng. Các hình nối nhau thì dùng chung một que.', '20 is 5 × 4, as if each square stood alone. Joined squares share a stick.') }
            ],
            wrongFeedback: q('Thay n = 5 rồi nhân trước: 5 × 3 = 15, sau đó cộng 1.', 'Put in n = 5 and multiply first: 5 × 3 = 15, then add 1.'),
            explain: q('1 + 5 × 3 = 1 + 15 = 16 que.', '1 + 5 × 3 = 1 + 15 = 16 sticks.') },

          /* Added 12/12/2026 (idea only from Illustrative Mathematics K–5, Grade 4, CC BY 4.0; words and pictures our own) */
          { id: 'm4-ex-whatif-matches', type: 'mcq', kind: 'what-if',
            prompt: q('Với n = 5, 1 + n × 3 = 16. Đổi n = 6 thì giá trị mới bằng mấy?', 'For n = 5, 1 + n × 3 = 16. If n changes to 6, what is the new value?'),
            figure: { svg: picMatchN6, alt: q('Dòng trên ghi n = 5 cho 1 + 5 × 3 = 16; mũi tên đổi 5 thành 6, dòng dưới ghi 1 + 6 × 3 = ?.', 'Top line shows n = 5 gives 1 + 5 × 3 = 16; arrow changes 5 to 6, bottom line shows 1 + 6 × 3 = ?.') },
            options: [
              { text: q('19', '19'), correct: true, feedback: q('Đúng! Thay n = 6, nhân trước cộng sau: 1 + 6 × 3 = 1 + 18 = 19.', 'Right! Put n = 6 and multiply first: 1 + 6 × 3 = 1 + 18 = 19.') },
              { text: q('21', '21'), feedback: q('21 là (1 + 6) × 3, tức con đã cộng trước. Không có ngoặc phải nhân 6 × 3 trước.', '21 is (1 + 6) × 3, adding first. Without brackets, multiply 6 × 3 first.') },
              { text: q('20', '20'), feedback: q('Con cộng thêm 4 que rồi. Mỗi hình vuông nối thêm chỉ cần thêm 3 que: 16 + 3 = 19.', 'You added 4 sticks. Each extra joined square needs only 3 more sticks: 16 + 3 = 19.') }
            ],
            explain: q('Thay n = 6 vào 1 + n × 3: nhân trước được 6 × 3 = 18, rồi cộng 1 được 19.', 'Put n = 6 into 1 + n × 3: multiply first to get 18, then add 1 to get 19.') }
        ]
      },

      apply: {
        intro: q('Biểu thức chứa chữ giúp con tính nhanh chu vi mảnh vườn, khung ảnh hay tiền mua vé.', 'Expressions with letters help you quickly find the perimeter of a garden or a frame, or the cost of tickets.'),
        questions: [
          { id: 'a-fence', type: 'mcq', kind: 'connect',
            prompt: q('Mảnh vườn hình chữ nhật dài 8 m, rộng 5 m. Cần bao nhiêu mét lưới để rào quanh vườn?', 'A rectangular garden is 8 m long and 5 m wide. How many metres of fence go all the way round?'),
            figure: { svg: picGarden, alt: q('Mảnh vườn hình chữ nhật 8 m và 5 m, viền cam là hàng rào.', 'An 8 m by 5 m rectangular garden; the orange border is the fence.') },
            options: [
              { text: q('26 m', '26 m'), correct: true, feedback: q('Đúng rồi. (8 + 5) × 2 = 13 × 2 = 26 m, giống cách tính chu vi con đã học ở lớp 3.', 'Yes! (8 + 5) × 2 = 13 × 2 = 26 m, just like the perimeter you learned in grade 3.') },
              { text: q('18 m', '18 m'), feedback: q('18 là 8 + 5 × 2, vì con nhân trước nên rào thiếu một cạnh dài 8 m. Phải tính trong ngoặc trước.', '18 is 8 + 5 × 2: you multiplied first, so one 8 m side has no fence. Do the brackets first.') },
              { text: q('13 m', '13 m'), feedback: q('13 m mới là 8 + 5, nửa vòng vườn thôi. Phải nhân 2 cho đủ bốn cạnh.', '13 m is 8 + 5, only half way round. Multiply by 2 for all four sides.') },
              { text: q('40 m', '40 m'), feedback: q('40 là 8 × 5, đó là số ô vuông bên trong vườn. Hàng rào chạy quanh viền.', '40 is 8 × 5, the squares inside the garden. The fence goes round the edge.') }
            ],
            explain: q('P = (a + b) × 2 = (8 + 5) × 2 = 26 m.', 'P = (a + b) × 2 = (8 + 5) × 2 = 26 m.') },

          { id: 'a-frame', type: 'mcq', kind: 'real-world',
            prompt: q('Khung ảnh hình vuông có cạnh 15 cm. Mẹ dán ruy băng quanh mép khung. Cần bao nhiêu xăng-ti-mét ruy băng?', 'A square photo frame has 15 cm sides. Mum sticks ribbon all round the edge. How many centimetres of ribbon does she need?'),
            options: [
              { text: q('60 cm', '60 cm'), correct: true, feedback: q('Chính xác. P = a × 4 = 15 × 4 = 60 cm.', 'Yes! P = a × 4 = 15 × 4 = 60 cm.') },
              { text: q('30 cm', '30 cm'), feedback: q('30 là 15 × 2, mới đủ hai cạnh. Khung hình vuông có 4 cạnh.', '30 is 15 × 2, only two sides. A square frame has 4 sides.') },
              { text: q('19 cm', '19 cm'), feedback: q('19 là 15 + 4. Công thức là a × 4 nên phải nhân chứ không cộng.', '19 is 15 + 4. The formula is a × 4, so multiply, do not add.') },
              { text: q('225 cm', '225 cm'), feedback: q('225 là 15 × 15, đó là số ô vuông 1 cm phủ kín tấm ảnh. Ruy băng chỉ chạy quanh mép.', '225 is 15 × 15, the 1 cm squares covering the photo. The ribbon only goes round the edge.') }
            ],
            explain: q('Hình vuông cạnh a có chu vi P = a × 4.', 'A square with side a has perimeter P = a × 4.') },

          { id: 'a-ticket', type: 'mcq', kind: 'real-world',
            prompt: q('Mỗi vé xem xiếc giá a nghìn đồng. Nhà con mua 4 vé. Biểu thức nào cho biết số tiền phải trả?', 'Each circus ticket costs a thousand dong. Your family buys 4 tickets. Which expression gives the cost?'),
            options: [
              { text: q('a × 4 (nghìn đồng)', 'a × 4 (thousand dong)'), correct: true, feedback: q('Hay lắm. Giá một vé lấy 4 lần là a × 4. Nếu a = 50 thì phải trả 200 nghìn đồng.', 'Right! One ticket’s price taken 4 times: a × 4. If a = 50, you pay 200 thousand dong.') },
              { text: q('a + 4 (nghìn đồng)', 'a + 4 (thousand dong)'), feedback: q('a + 4 là giá một vé cộng thêm 4 nghìn. Mua 4 vé thì con phải lấy giá một vé nhân 4.', 'a + 4 is one ticket plus 4 thousand. For 4 tickets, one ticket’s price is taken 4 times.') },
              { text: q('4 × 4 (nghìn đồng)', '4 × 4 (thousand dong)'), feedback: q('4 × 4 là coi mỗi vé giá 4 nghìn. Giá một vé là a nghìn đồng, chưa chắc đã là 4.', '4 × 4 treats each ticket as 4 thousand. One ticket costs a thousand dong, and a is not 4.') }
            ],
            explain: q('Giá một vé là a, mua 4 vé thì số tiền phải trả là a × 4.', 'One ticket costs a, so 4 tickets cost a × 4.') },

          /* Added 12/12/2026 (idea only from Illustrative Mathematics K–5, Grade 4, CC BY 4.0; words and pictures our own) */
          { id: 'm4-ex-apply-shop', type: 'mcq', kind: 'real-world',
            prompt: q('Mỗi quyển vở giá a nghìn. Minh mua 3 quyển và bút 12 nghìn. Với a = 8, Minh trả mấy nghìn?', 'Each notebook costs "a" thousand dong. Minh buys 3 notebooks and a 12-thousand pen. For a = 8, how much does Minh pay?'),
            figure: { svg: picShop, alt: q('Hình minh hoạ ba quyển vở mỗi quyển ghi giá a cộng với một cây bút giá 12 nghìn; bên dưới ghi a = 8, Tổng = ?.', 'Illustrative picture of three notebooks each labelled a plus one pen costing 12 thousand; below it says a = 8, Total = ?.') },
            options: [
              { text: q('36 nghìn đồng', '36 thousand dong'), correct: true, feedback: q('Đúng! Thay a = 8 rồi nhân trước: 8 × 3 + 12 = 24 + 12 = 36 nghìn đồng.', 'Right! Put a = 8 and multiply first: 8 × 3 + 12 = 24 + 12 = 36 thousand dong.') },
              { text: q('24 nghìn đồng', '24 thousand dong'), feedback: q('24 nghìn mới là tiền 3 quyển vở (8 × 3). Con nhớ cộng thêm 12 nghìn tiền cây bút nữa.', '24 thousand is only for the 3 notebooks (8 × 3). Remember to add 12 thousand for the pen.') },
              { text: q('23 nghìn đồng', '23 thousand dong'), feedback: q('23 là 8 + 3 + 12. Mua 3 quyển giá 8 nghìn phải lấy 8 × 3 = 24, rồi mới cộng 12.', '23 is 8 + 3 + 12. Buying 3 notebooks at 8 thousand each means 8 × 3 = 24 first, then add 12.') }
            ],
            explain: q('Tổng tiền là a × 3 + 12. Thay a = 8: tính nhân trước được 8 × 3 = 24, cộng 12 bằng 36 nghìn đồng.', 'The total cost is a × 3 + 12. Put a = 8: multiply first to get 24, then add 12 for 36 thousand dong.') }
        ],
        mission: q('Con chọn một đồ vật hình vuông hoặc hình chữ nhật ở nhà như quyển vở hay khăn tay. Con đo các cạnh, dùng công thức tính chu vi, rồi lấy thước dây đo vòng quanh để kiểm tra lại nhé.', 'Pick a square or rectangular thing at home, like a notebook or a handkerchief. Measure its sides, find the perimeter with the formula, then check by measuring round it with a tape.')
      },

      review: {
        cards: [
          { id: 'what-letter', front: q('Chữ a trong 5 + a là số mấy?', 'Which number is the a in 5 + a?'),
            back: q('Số nào cũng được. Mỗi lần thay a bằng một số, ta được một giá trị của biểu thức.', 'Any number. Each number you put in for a gives one value of the expression.'),
            figure: { svg: picTable, alt: q('a bằng 1, 3, 7 thì 5 + a bằng 6, 8, 12.', 'a = 1, 3, 7 gives 5 + a = 6, 8, 12.') } },
          { id: 'value-six', front: q('Với a = 6, biểu thức 5 + a có giá trị bằng bao nhiêu? Vì sao?', 'If a = 6, what is 5 + a? Why?'),
            back: q('11, vì thay a bằng 6 rồi cộng: 5 + 6 = 11.', '11, because you put 6 in for a and add: 5 + 6 = 11.') },
          { id: 'brackets-first', front: q('Tính (a + b) × 2 với a = 4, b = 1 như thế nào?', 'How do you work out (a + b) × 2 with a = 4, b = 1?'),
            back: q('Tính trong ngoặc trước: (4 + 1) × 2 = 5 × 2 = 10.', 'Brackets first: (4 + 1) × 2 = 5 × 2 = 10.') },
          { id: 'not-53', front: q('Vì sao 5 × a với a = 3 không bằng 53?', 'Why is 5 × a not 53 when a = 3?'),
            back: q('Vì phải giữ dấu ×: 5 × 3 = 15. Số 53 là viết hai số cạnh nhau.', 'Because the × sign stays: 5 × 3 = 15. 53 is just the two numbers side by side.') },
          { id: 'square-formula', front: q('Vì sao chu vi hình vuông là a × 4?', 'Why is the perimeter of a square a × 4?'),
            back: q('Hình vuông có 4 cạnh bằng nhau, mỗi cạnh dài a nên ta có a + a + a + a = a × 4.', 'A square has 4 equal sides of a: a + a + a + a = a × 4.'),
            figure: { svg: picSqA, alt: q('Hình vuông cạnh a: P = a × 4.', 'Square with side a: P = a × 4.') } },
          { id: 'match-row', front: q('Xếp 3 hình vuông que diêm nối nhau cần mấy que? Vì sao?', 'How many sticks for 3 joined matchstick squares? Why?'),
            back: q('10 que, gồm 1 que đầu và 3 lần thêm 3 que, tức là 1 + 3 × 3 = 10.', '10 sticks: the first one, then 3 more three times: 1 + 3 × 3 = 10.') },
          { id: 'grade3-link', front: q('Ở lớp 3 con tính chu vi hình chữ nhật 4 cm, 3 cm thế nào? Giờ viết gọn ra sao?', 'In grade 3, how did you find the perimeter of a 4 cm by 3 cm rectangle? How do you write it now?'),
            back: q('(4 + 3) × 2 = 14 cm. Giờ con viết công thức chung là P = (a + b) × 2.', '(4 + 3) × 2 = 14 cm. Now you write it for any rectangle: P = (a + b) × 2.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
