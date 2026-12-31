/* [Opus] m4-expressions - Biểu thức chứa chữ (lớp 4). Original text and figures.
 * Every calculation written in this file is the output of the widget model (M.line / M.evaluate) for those numbers.
 * Counted picture parts (see widgets.js): <circle class="apple">, <path class="bag" data-letter>, <rect class="cell">,
 * <g class="match">, <g class="match-row" data-n>, <path class="edge-on"> / <path class="edge-off">, <ellipse class="plate">. */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m4-expressions/value-machine'].model;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', DORANGE = '#c2410c', PURPLE = '#6d28d9';
  var A = M.LETTER_INK.a, B = M.LETTER_INK.b;

  /* Local bilingual SVG text helper (Rule 91: Grade 4 VI >= 21, EN >= 18, gap >= 1.1 * vi.fs) */
  function T(x, y, vi, en, o) {
    o = o || {};
    var fs = Math.max(21, o.size || 21);
    var efs = Math.max(18, o.enSize || Math.round(fs * 0.86));
    var gap = o.gap || Math.ceil(fs * 1.15);
    var anc = o.anchor || 'middle';
    var w = o.weight || 700;
    var fill = o.fill || INK;
    var efill = o.enFill || MUTED;
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + fs + '" font-weight="' + w + '" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anc + '" font-size="' + efs + '" font-weight="600" fill="' + efill + '">' + en + '</text>' +
      '</g>';
  }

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
    num(200, 200, '?', 60, MUTED) + num(80, 268, 'Mai', 24, INK) + num(320, 268, 'Nam', 24, INK), 284);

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
  /* a = 2, b = 3, c = 5 -> 10 (avoids 4 and 9/11) */
  var picABC = card(M.pictureSvg('a-plus-b-plus-c', { a: 2, b: 3, c: 5 }) + num(200, 282, 'a + b + c = ' + M.evaluate('a-plus-b-plus-c', { a: 2, b: 3, c: 5 }), 30, INK), 300);

  /* ---------- chain 2: matchsticks, multiply before adding ---------- */
  var picMatch123 = card((function () {
    var s = '';
    [1, 2, 3].forEach(function (n, i) {
      var y = 18 + i * 82;
      s += M.matchRowSvg(n, 36, y, 38) + T(260, y + 26, M.matches(n) + ' que', M.matches(n) + ' sticks', { size: 22, weight: 800, fill: INK });
    });
    return s + num(362, 102, '+3', 26, GREEN) + num(362, 184, '+3', 26, GREEN);
  })(), 268);
  var GROUP = ['#f59e0b', '#0ea5e9'];
  var picMatchRule = card(M.matchRowSvg(4, 100, 18, 50, { first: '#78350f', colors: GROUP }) +
    '<text x="200" y="122" text-anchor="middle" font-size="30" font-weight="800"><tspan fill="#78350f">1</tspan> + <tspan fill="#d97706">3</tspan> + <tspan fill="#0284c7">3</tspan> + <tspan fill="#d97706">3</tspan> + <tspan fill="#0284c7">3</tspan></text>' +
    num(200, 174, '1 + n × 3', 34, DORANGE) +
    T(200, 212, 'n là số hình vuông', 'n is the number of squares', { size: 22, weight: 700, fill: MUTED }), 256);
  /* n = 2: 1 + 2 × 3 = 1 + 6 = 7 (right) vs (1 + 2) × 3 = 3 × 3 = 9 (wrong) — avoids 15 and = 4 */
  var picMatchCalc = card(M.matchRowSvg(2, 164, 14, 36) +
    tick(16, 92, 0.9) + num(64, 116, M.steps('1 + n × 3', { n: 2 }).slice(1).join(' = '), 25, GREEN, 'start') +
    cross(20, 146, 0.8) + num(64, 170, M.line('(1 + 2) × 3', {}), 25, RED, 'start') +
    T(200, 212, 'nhân trước, cộng sau', 'multiply first, then add', { size: 22, weight: 800, fill: MUTED }), 256);
  var picOrder = card((function () {
    var s = '', labels = [['ngoặc', 'brackets'], ['nhân, chia', 'times, divide'], ['cộng, trừ', 'plus, minus']];
    [0, 1, 2].forEach(function (i) {
      var x = 16 + i * 130;
      s += '<rect x="' + x + '" y="28" width="108" height="104" rx="14" fill="#fff" stroke="' + PURPLE + '" stroke-width="3"/>' +
        '<circle cx="' + (x + 12) + '" cy="30" r="16" fill="' + PURPLE + '"/>' + num(x + 12, 39, String(i + 1), 22, '#fff');
      if (i === 0) s += num(x + 54, 94, '( )', 36, INK);
      else if (i === 1) s += T(x + 54, 78, '× :', '× ÷', { size: 30, enSize: 24, gap: 34, weight: 800, fill: INK, enFill: MUTED });
      else s += num(x + 54, 94, '+ −', 36, INK);
      s += T(x + 54, 166, labels[i][0], labels[i][1], { size: 21, weight: 800, fill: PURPLE });
      if (i < 2) s += arrow(x + 112, 80, x + 128, 80, MUTED, 4);
    });
    return s;
  })(), 214);

  /* ---------- chain 3: perimeter formulas on a grid (1 square = 1 cm) ---------- */
  var sq3 = M.shapeSvg(3, 3, { x: 70, y: 50, w: 120, h: 120 }, { top: '3 cm', left: '3 cm', maxCell: 40 });
  var picSq3 = card(sq3.svg + num(296, 92, '3 + 3 + 3 + 3', 24, INK) + num(296, 138, '= 3 × 4', 26, INK) + num(296, 184, '= ' + M.perimeterSquare(3) + ' cm', 28, DORANGE), 220);
  var sqA = M.shapeSvg(4, 4, { x: 50, y: 40, w: 120, h: 120 }, { top: 'a', left: 'a', right: 'a', bottom: 'a', maxCell: 30, size: 26, color: A });
  var picSqA = card(sqA.svg + num(300, 96, 'a + a + a + a', 24, INK) + num(300, 148, 'P = a × 4', 34, DORANGE), 220);
  /* 6 cm × 3 cm -> P = (6 + 3) × 2 = 18 cm (avoids 16 cm) */
  var r63 = M.shapeSvg(6, 3, { x: 74, y: 50, w: 144, h: 110 }, { top: '6 cm', left: '3 cm', maxCell: 24 });
  var picRect63 = card(r63.svg + num(310, 92, '6 + 3 + 6 + 3', 22, INK) + num(310, 138, '= (6 + 3) × 2', 22, INK) + num(310, 184, '= ' + M.perimeterRect(6, 3) + ' cm', 28, DORANGE), 220);
  var rAB = M.shapeSvg(5, 3, { x: 125, y: 40, w: 150, h: 90 }, { top: 'a', bottom: 'a', left: 'b', right: 'b', maxCell: 30, size: 26, color: INK });
  var picRectAB = card(rAB.svg +
    num(200, 212, 'P = (a + b) × 2', 34, DORANGE), 236);
  var r62 = M.shapeSvg(6, 2, { x: 80, y: 36, w: 240, h: 100 }, { top: '6 cm', left: '2 cm', maxCell: 30 });
  var picRect62 = card(r62.svg, 150);

  /* ---------- myths ---------- */
  /* 6 × 3: 6 + 3 × 2 = 12 vs (6 + 3) × 2 = 18 (avoids 11 and 16) */
  var picFence = card((function () {
    var L = M.shapeSvg(6, 3, { x: 24, y: 24, w: 144, h: 78 }, { border: 'fence', maxCell: 24 });
    var R = M.shapeSvg(6, 3, { x: 216, y: 24, w: 144, h: 78 }, { border: 'all', maxCell: 24 });
    return L.svg + R.svg + cross(176, 26, 0.7) + tick(366, 40, 0.7) +
      num(100, 142, M.steps('rect-no-brackets', { a: 6, b: 3 })[1] + ' = ' + M.evaluate('rect-no-brackets', { a: 6, b: 3 }), 22, RED) +
      num(294, 142, M.steps('rect', { a: 6, b: 3 })[1] + ' = ' + M.perimeterRect(6, 3), 22, GREEN) +
      T(100, 184, 'hở một cạnh', 'one side missing', { size: 21, weight: 800, fill: RED }) +
      T(294, 184, 'đủ 4 cạnh', 'all 4 sides', { size: 21, weight: 800, fill: GREEN });
  })(), 232);
  /* 7 × a with a = 2: 2 plates of 7 apples = 14, not 72 (avoids 15) */
  var pic72 = card((function () {
    var s = num(200, 40, '7 × a', 30, INK).replace('</text>', '') + '<tspan fill="' + MUTED + '">,  </tspan><tspan fill="' + A + '">a = 2</tspan></text>';
    [120, 280].forEach(function (cx) {
      s += '<ellipse class="plate" cx="' + cx + '" cy="104" rx="64" ry="34" fill="#fff" stroke="' + MUTED + '" stroke-width="3"/>' + M.applesSvg(cx, 102, 7);
    });
    return s + tick(20, 160, 0.8) + num(60, 184, '7 × 2 = ' + M.evaluate('7 × a', { a: 2 }), 30, GREEN, 'start') +
      num(308, 184, '72', 34, RED) + cross(350, 160, 0.8) +
      T(200, 226, '7 lấy 2 lần', '7 taken 2 times', { size: 22, weight: 700, fill: MUTED });
  })(), 268);

  /* garden for the apply question: 8 m × 5 m, the orange border is the fence */
  var picGarden = card(M.shapeSvg(8, 5, { x: 100, y: 40, w: 200, h: 130 }, { top: '8 m', left: '5 m', maxCell: 24 }).svg, 196);

  /* ---------- summary: the whole lesson in four panels ---------- */
  var figMap = (function () {
    var H = 840, s = '<svg viewBox="0 0 400 ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + H + '" fill="#f8fafc"/>';
    s += '<rect x="52" y="8" width="296" height="66" rx="28" fill="#ede9fe" stroke="#7c3aed" stroke-width="4"/>' + T(200, 35, 'Biểu thức chứa chữ', 'Expressions with letters', { size: 22, weight: 800, fill: PURPLE });
    function panel(y, h, title, inner, stroke) {
      return '<rect x="10" y="' + y + '" width="380" height="' + h + '" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + T(200, y + 30, title[0], title[1], { size: 22, weight: 800, fill: INK }) + inner;
    }
    s += panel(86, 174, ['Chữ thay cho một số', 'A letter stands for a number'],
      M.bagSvg(110, 208, 'a', 3, { scale: 0.7 }) + num(260, 200, 'a = 3', 28, A) + num(260, 240, '5 + a = 8', 28, INK), A);
    var t = '';
    VALUES.forEach(function (v, i) {
      var x = 170 + i * 74;
      t += num(x, 368, String(v), 28, A) + num(x, 420, String(M.evaluate('five-plus-a', { a: v })), 28, GREEN);
    });
    s += panel(272, 174, ['Mỗi số, một giá trị', 'Each number, one value'],
      '<text x="96" y="368" text-anchor="middle" font-size="28" font-weight="800" font-style="italic" fill="' + A + '">a</text>' + num(96, 420, '5 + a', 28, INK) +
      '<path d="M40,384 H370" stroke="' + MUTED + '" stroke-width="2"/>' + t, GREEN);
    var o = '';
    [['( )', 30], ['×', 160], ['+', 290]].forEach(function (b, i) {
      o += '<rect x="' + b[1] + '" y="526" width="80" height="58" rx="12" fill="#fff" stroke="' + PURPLE + '" stroke-width="3"/>' + num(b[1] + 40, 567, b[0], 34, INK);
      if (i < 2) o += arrow(b[1] + 88, 555, b[1] + 122, 555, MUTED, 4);
    });
    s += panel(458, 152, ['Thứ tự tính', 'Order of steps'], o, PURPLE);
    var sq = M.shapeSvg(3, 3, { x: 40, y: 696, w: 60, h: 60 }, { maxCell: 20 }), rc = M.shapeSvg(4, 2, { x: 250, y: 706, w: 80, h: 40 }, { maxCell: 20 });
    s += panel(622, 200, ['Chu vi', 'Perimeter'],
      sq.svg + num(70, 796, 'a × 4', 26, DORANGE) + rc.svg + num(290, 796, '(a + b) × 2', 26, DORANGE), DORANGE);
    return s + '</svg>';
  })();

  /* ---------- Added 12/12/2026 (idea only from Illustrative Mathematics K–5, Grade 4, CC BY 4.0; words and pictures our own) ---------- */
  /* practice, after p-matches: n = 3 gives 1 + 3 × 3 = 10 (grey, known from why); orange arrow doubles n to 6; the new line is only "?".
   * Does not reveal 16 from p-matches, and does not put 6 in for n: that is the child's step. */
  var picMatchN6 = card(num(64, 66, 'n = 3', 24, MUTED) + num(112, 66, '→  1 + 3 × 3 = 10', 24, MUTED, 'start') +
    arrow(64, 84, 64, 128, DORANGE) +
    num(64, 160, 'n = 6', 24, '#1d4ed8') + num(112, 160, '→  ?', 24, '#1d4ed8', 'start'), 196);
  /* apply, after a-ticket: 3 notebooks marked a (price a thousand each), + one pen with a 12 thousand tag; "a = 8 → Total = ?".
   * The total (36) is not written. "Minh hoạ" marks the prices as made up. */
  var picShop = card((function () {
    var s = '';
    [24, 82, 140].forEach(function (x) {
      s += '<rect class="book" x="' + x + '" y="56" width="48" height="72" rx="5" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="3"/>' +
        '<line x1="' + (x + 8) + '" y1="56" x2="' + (x + 8) + '" y2="128" stroke="#1d4ed8" stroke-width="2"/>' + num(x + 28, 101, 'a', 26, A);
    });
    s += num(218, 102, '+', 32, INK);
    s += '<g class="pen"><rect x="248" y="82" width="92" height="16" rx="4" fill="#fdba74" stroke="' + DORANGE + '" stroke-width="2.5"/>' +
      '<path d="M340,82 L362,90 L340,98 Z" fill="#fde68a" stroke="' + DORANGE + '" stroke-width="2.5" stroke-linejoin="round"/></g>';
    s += T(304, 134, '12 nghìn', '12 thousand', { size: 22, weight: 800, fill: DORANGE });
    s += T(386, 26, 'Minh hoạ', 'Illustration', { size: 21, weight: 700, fill: MUTED, anchor: 'end' });
    s += T(200, 206, 'a = 8 → Tổng = ?', 'a = 8 → Total = ?', { size: 23, weight: 800, fill: INK });
    return s;
  })(), 252);

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm4-expressions',
    version: 3,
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
          { text: q('Mai tính sai rồi', 'Mai got it wrong') },
          { text: q('Nam tính sai rồi', 'Nam got it wrong') },
          { text: q('Cả hai đều đúng', 'Both can be right') }
        ],
        answer: 2,
        reveal: q('Cả hai bạn đều có thể đúng. Mai thay a = 3 nên tính ra 8, còn Nam thay a = 7 nên ra 12.\nTa có thể thay chữ a bằng nhiều số. Mỗi số cho một giá trị của biểu thức.', 'Both can be right. Mai put in a = 3 and got 8; Nam put in a = 7 and got 12.\nThe letter a can be many numbers. Each number gives one value of the expression.')
      },

      explore: {
        intro: q('Đây là **máy tính giá trị**. Con chọn một biểu thức, rồi bấm + hoặc − để đổi số cho a, b, c. Máy sẽ thay số và tính từng bước cho con xem.', 'This is the **value machine**. Choose an expression, then press + or − to change a, b, c. The machine puts the numbers in and works it out step by step.'),
        widget: 'm4-expressions/value-machine',
        tasks: [
          { id: 'many-values', auto: true, text: q('Chọn 5 + a rồi thử ba số khác nhau cho a. Mỗi lần con tính ra giá trị nào?', 'Choose 5 + a. Try three different numbers for a. What value do you get each time?') },
          { id: 'rect-16', auto: true, text: q('Chọn (a + b) × 2, đặt a = 6, b = 3. Chu vi hình chữ nhật là bao nhiêu?', 'Choose (a + b) × 2 with a = 6, b = 3. What is the perimeter of the rectangle?') },
          { id: 'fence-11', auto: true, text: q('Giữ a = 6, b = 3 rồi chọn a + b × 2. Vì sao kết quả nhỏ hơn?', 'Keep a = 6, b = 3 and choose a + b × 2. Why is the answer smaller?') },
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
            { svg: picABC, alt: q('Ba túi a, b, c có 2, 3 và 5 quả táo. a + b + c = 10.', 'Three bags a, b, c with 2, 3 and 5 apples. a + b + c = 10.'),
              text: q('Biểu thức có thể chứa hai, ba chữ, mỗi chữ một túi.', 'An expression can have two or three letters, one bag each.') }
          ] },
          { type: 'check', question: { id: 'c-value', type: 'mcq',
            prompt: q('Với a = 3, biểu thức 6 + a có giá trị bằng bao nhiêu?', 'If a = 3, what is the value of 6 + a?'),
            options: [
              { text: q('9', '9'), correct: true, feedback: q('Đúng rồi. Thay a bằng 3 rồi cộng: 6 + 3 = 9.', 'Yes! Put 3 in for a and add: 6 + 3 = 9.') },
              { text: q('63', '63'), feedback: q('63 là viết số 6 và số 3 liền nhau. Giữa hai số có dấu +.', '63 is just 6 and 3 side by side. There is a + sign between them.') },
              { text: q('18', '18'), feedback: q('18 là 6 × 3. Biểu thức có dấu cộng, không có dấu nhân.', '18 is 6 × 3. The expression has a plus sign, not a times sign.') },
              { text: q('Không tính được', 'It cannot be worked out'), feedback: q('Tính được chứ. Đã biết a = 3 thì con thay vào là ra một giá trị của biểu thức.', 'It can. Once you know a = 3, put it in and you get a value of the expression.') }
            ],
            explain: q('Thay chữ bằng số, giữ nguyên các dấu, rồi tính.', 'Put the number in for the letter, keep the signs, then work it out.') } },
          { type: 'callout', kind: 'myth', text: q('**“Chữ a lúc nào cũng là một số cố định.”** Không phải. Con có thể thay a bằng nhiều số, mỗi số cho một giá trị của biểu thức.', '**“The letter a is always the same number.”** No. You can put in many different numbers for a. Each number gives one value of the expression.') },
          { type: 'chain', title: q('Que diêm: nhân trước, cộng sau', 'Matchsticks: multiply before adding'), items: [
            { svg: picMatch123, alt: q('Hàng 1 hình vuông cần 4 que, 2 hình vuông nối nhau cần 7 que, 3 hình vuông cần 10 que.', '1 square takes 4 sticks, 2 joined squares take 7, 3 squares take 10.'),
              text: q('Mỗi hình vuông mới chỉ cần thêm 3 que.', 'Each new square needs only 3 more sticks.') },
            { svg: picMatchRule, alt: q('4 hình vuông nối nhau: que đầu tô nâu, mỗi nhóm 3 que một màu. 1 + 3 + 3 + 3 + 3, viết gọn là 1 + n × 3.', '4 joined squares: the first stick is brown, each group of 3 has its own colour. 1 + 3 + 3 + 3 + 3, or 1 + n × 3.'),
              text: q('Có n hình vuông thì cần 1 + n × 3 que.', 'With n squares you need 1 + n × 3 sticks.') },
            { svg: picMatchCalc, alt: q('Với n = 2: 1 + 2 × 3 = 1 + 6 = 7 que, đúng. (1 + 2) × 3 = 9 là sai.', 'For n = 2: 1 + 2 × 3 = 1 + 6 = 7 sticks, right. (1 + 2) × 3 = 9 is wrong.'),
              text: q('Nhân trước, cộng sau: 1 + 2 × 3 = 7 que.', 'Multiply first, then add: 1 + 2 × 3 = 7 sticks.') },
            { svg: picOrder, alt: q('Ba bước: 1 là ngoặc, 2 là nhân, chia, 3 là cộng, trừ.', 'Three steps: 1 brackets, 2 multiply and divide, 3 add and subtract.'),
              text: q('Có ngoặc thì tính trong ngoặc trước. Rồi nhân, chia, sau đó cộng, trừ.', 'Brackets come first. Then multiply and divide, then add and subtract.') }
          ] },
          { type: 'chain', title: q('Công thức chu vi', 'Perimeter formulas'), items: [
            { svg: picSq3, alt: q('Hình vuông cạnh 3 cm trên lưới ô vuông. 3 + 3 + 3 + 3 = 3 × 4 = 12 cm.', 'A square with 3 cm sides on a grid. 3 + 3 + 3 + 3 = 3 × 4 = 12 cm.'),
              text: q('Hình vuông có 4 cạnh bằng nhau: 3 × 4 = 12 cm.', 'A square has 4 equal sides: 3 × 4 = 12 cm.') },
            { svg: picSqA, alt: q('Hình vuông có bốn cạnh đều ghi chữ a. a + a + a + a, tức là P = a × 4.', 'A square with a on all four sides. a + a + a + a, that is P = a × 4.'),
              text: q('Cạnh là a thì chu vi hình vuông là **P = a × 4**.', 'If the side is a, the perimeter of the square is **P = a × 4**.') },
            { svg: picRect63, alt: q('Hình chữ nhật 6 cm và 3 cm trên lưới. 6 + 3 + 6 + 3 = (6 + 3) × 2 = 18 cm.', 'A 6 cm by 3 cm rectangle on a grid. 6 + 3 + 6 + 3 = (6 + 3) × 2 = 18 cm.'),
              text: q('Hai cạnh dài, hai cạnh ngắn: (6 + 3) × 2 = 18 cm.', 'Two long sides, two short sides: (6 + 3) × 2 = 18 cm.') },
            { svg: picRectAB, alt: q('Hình chữ nhật có cạnh dài ghi a, cạnh ngắn ghi b. P = (a + b) × 2.', 'A rectangle with long sides a and short sides b. P = (a + b) × 2.'),
              text: q('Chiều dài a, chiều rộng b: **P = (a + b) × 2**.', 'Length a, width b: **P = (a + b) × 2**.') }
          ] },
          { type: 'check', question: { id: 'c-rect', type: 'mcq',
            prompt: q('Với a = 6 cm, b = 2 cm, biểu thức (a + b) × 2 có giá trị bao nhiêu?', 'With a = 6 cm and b = 2 cm, what is the value of (a + b) × 2?'),
            figure: { svg: picRect62, alt: q('Hình chữ nhật 6 cm và 2 cm trên lưới ô vuông, viền cam.', 'A 6 cm by 2 cm rectangle on a grid with an orange border.') },
            options: [
              { text: q('16 cm', '16 cm'), correct: true, feedback: q('Chính xác. Tính trong ngoặc 6 + 2 = 8 trước, rồi lấy 8 × 2 cho đủ bốn cạnh.', 'Yes! Do the brackets 6 + 2 = 8 first, then take 8 × 2 for all four sides.') },
              { text: q('10 cm', '10 cm'), feedback: q('10 là 6 + 2 × 2, vì con nhân trước nên thiếu một cạnh dài. Phải tính trong ngoặc trước: (6 + 2) × 2.', '10 is 6 + 2 × 2: you multiplied first, so one long side is missing. Do the brackets first: (6 + 2) × 2.') },
              { text: q('12 cm', '12 cm'), feedback: q('12 là 6 × 2, tức là số ô vuông bên trong hình. Biểu thức này cộng hai cạnh trước rồi nhân 2.', '12 is 6 × 2, the number of squares inside. This expression adds the two sides first, then multiplies by 2.') },
              { text: q('8 cm', '8 cm'), feedback: q('8 là 6 + 2, mới tính xong phần trong ngoặc. Con cần nhân 2 nữa cho đủ bốn cạnh.', '8 is 6 + 2, only the part inside the brackets. Multiply by 2 as well for all four sides.') }
            ],
            explain: q('Với P = (a + b) × 2, con cộng chiều dài với chiều rộng trước rồi mới nhân 2.', 'P = (a + b) × 2: add length and width first, then multiply by 2.') } },
          { type: 'callout', kind: 'myth', text: q('**“(a + b) × 2 cũng là a + b × 2.”** Không phải. Bỏ ngoặc đi thì phải nhân trước, hàng rào sẽ hở một cạnh.', '**“(a + b) × 2 is the same as a + b × 2.”** No. Without brackets you multiply first, and the fence is missing one side.') },
          { type: 'figure', svg: picFence,
            alt: q('Hai hình chữ nhật 6 và 3. Hình trái chỉ viền 3 cạnh, cạnh dưới đứt nét đỏ: 6 + 3 × 2 = 12. Hình phải viền đủ 4 cạnh: (6 + 3) × 2 = 18.', 'Two 6 by 3 rectangles. Left: only 3 sides, the bottom is dashed red: 6 + 3 × 2 = 12. Right: all 4 sides: (6 + 3) × 2 = 18.') },
          { type: 'callout', kind: 'myth', text: q('**“a = 2 thì 7 × a = 72.”** Sai rồi. Thay a bằng 2 nhưng phải giữ dấu ×: 7 × 2 = 14.', '**“If a = 2, then 7 × a = 72.”** Wrong. Put 2 in for a but keep the × sign: 7 × 2 = 14.') },
          { type: 'figure', svg: pic72,
            alt: q('7 × a với a = 2: hai đĩa, mỗi đĩa 7 quả táo, tất cả 14 quả. 7 × 2 = 14 đúng, 72 sai.', '7 × a with a = 2: two plates of 7 apples, 14 apples in all. 7 × 2 = 14 is right, 72 is wrong.') }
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
          { svg: pic72, alt: q('7 × 2 = 14, không phải 72.', '7 × 2 = 14, not 72.'), text: q('Giữ dấu ×: 7 × 2 = 14.', 'Keep the × sign: 7 × 2 = 14.') }
        ],
        links: [
          { lesson: 'm3-perimeter-area', note: q('Ở lớp 3 con đã tính chu vi hình chữ nhật 5 cm, 2 cm là (5 + 2) × 2 = 14 cm. Bây giờ con viết chung cho mọi hình là P = (a + b) × 2.', 'In grade 3 you found the perimeter of a 5 cm by 2 cm rectangle: (5 + 2) × 2 = 14 cm. Now you write it for every rectangle: P = (a + b) × 2.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-abc', type: 'mcq', kind: 'explain',
            prompt: q('Tính giá trị của a + b + c với a = 2, b = 5, c = 4.', 'Find the value of a + b + c when a = 2, b = 5, c = 4.'),
            options: [
              { text: q('11', '11'), correct: true, feedback: q('Đúng lắm. Thay số vào từng chữ rồi cộng: 2 + 5 + 4 = 11.', 'Yes! Put in each number and add: 2 + 5 + 4 = 11.') },
              { text: q('7', '7'), feedback: q('7 là 2 + 5, con quên cộng thêm c = 4. Chữ nào trong biểu thức cũng phải thay số.', '7 is 2 + 5: you forgot to add c = 4. Every letter must get its number.') },
              { text: q('254', '254'), feedback: q('254 là viết ba số liền nhau. Giữa các số có dấu + nên con phải cộng ba số đó lại nhé.', '254 just writes the three digits side by side. There are + signs between them, so add the three numbers.') },
              { text: q('40', '40'), feedback: q('40 là 2 × 5 × 4. Biểu thức chỉ có dấu cộng, không có dấu nhân.', '40 is 2 × 5 × 4. The expression has only plus signs, no times signs.') }
            ],
            explain: q('Thay từng chữ bằng số đã cho, giữ nguyên các dấu rồi tính.', 'Put in each letter’s number, keep the signs, then work it out.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Với a = 7, b = 2, Lan tính a + b × 3 như sau: (7 + 2) × 3 = 27. Lan sai ở đâu?', 'With a = 7 and b = 2, Lan works out a + b × 3 like this: (7 + 2) × 3 = 27. What went wrong?'),
            options: [
              { text: q('Lan tự thêm dấu ngoặc', 'Lan added brackets'), correct: true, feedback: q('Đúng vậy. Biểu thức không có ngoặc nên phải nhân trước: 7 + 2 × 3 = 7 + 6 = 13.', 'Yes! The expression has no brackets, so multiply first: 7 + 2 × 3 = 7 + 6 = 13.') },
              { text: q('Lan cộng sai 7 + 2', 'Lan added 7 + 2 wrong'), feedback: q('7 + 2 = 9 và 9 × 3 = 27, Lan tính không sai. Con so dòng Lan viết với a + b × 3 xem.', '7 + 2 = 9 and 9 × 3 = 27, so her sums are fine. Compare what Lan wrote with a + b × 3.') },
              { text: q('Lan thay nhầm a và b', 'Lan swapped a and b'), feedback: q('Lan viết 7 vào chỗ a, 2 vào chỗ b, như thế là đúng. Con so các dấu trong hai dòng xem.', 'Lan wrote 7 for a and 2 for b, and that is right. Compare the signs in the two lines.') }
            ],
            explain: q('Không có ngoặc thì nhân trước: 7 + 2 × 3 = 7 + 6 = 13.', 'With no brackets, multiply first: 7 + 2 × 3 = 7 + 6 = 13.') },

          { id: 'p-53', type: 'mcq', kind: 'find-error',
            prompt: q('Với a = 3, Huy viết 5 × a = 53. Theo con, 5 × a bằng bao nhiêu?', 'With a = 3, Huy writes 5 × a = 53. What do you think 5 × a is?'),
            options: [
              { text: q('15', '15'), correct: true, feedback: q('Chuẩn rồi. Thay a bằng 3 và giữ dấu ×: 5 × 3 = 15.', 'Right! Put 3 in for a and keep the × sign: 5 × 3 = 15.') },
              { text: q('53', '53'), feedback: q('53 là viết số 5 cạnh số 3. Khi thay chữ bằng số, con giữ nguyên dấu × rồi tính 5 × 3 nhé.', '53 just writes 5 next to 3. When substituting for a letter, keep the × sign and work out 5 × 3.') },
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
              { value: 18, feedback: q('Con đã cộng 1 + 5 trước. Nhân trước, cộng sau nhé.', 'You added 1 + 5 first. Multiply first, then add.') },
              { value: 15, feedback: q('15 là 5 × 3, con quên que đầu tiên ở bên trái.', '15 is 5 × 3: you forgot the first stick on the left.') },
              { value: 20, feedback: q('20 là 5 × 4, đó là khi mỗi hình vuông đứng riêng. Các hình nối nhau thì dùng chung một que.', '20 is 5 × 4, as if each square stood alone. Joined squares share a stick.') }
            ],
            wrongFeedback: q('Thay n = 5 rồi nhân trước: 5 × 3 = 15, sau đó cộng 1.', 'Put in n = 5 and multiply first: 5 × 3 = 15, then add 1.'),
            explain: q('1 + 5 × 3 = 1 + 15 = 16 que.', '1 + 5 × 3 = 1 + 15 = 16 sticks.') },

          /* Added 12/12/2026 (idea only from Illustrative Mathematics K–5, Grade 4, CC BY 4.0; words and pictures our own) */
          { id: 'm4-ex-whatif-matches', type: 'mcq', kind: 'what-if',
            prompt: q('Với n = 3, 1 + n × 3 = 10 que. Nếu gấp đôi số hình vuông lên n = 6, cần mấy que?', 'For n = 3, 1 + n × 3 = 10 sticks. If you double the squares to n = 6, how many sticks?'),
            figure: { svg: picMatchN6, alt: q('n = 3 cần 10 que; mũi tên chỉ xuống n = 6, số que là dấu hỏi.', 'n = 3 needs 10 sticks; an arrow points to n = 6, sticks unknown.') },
            options: [
              { text: q('19', '19'), correct: true, feedback: q('Đúng! Que đầu chỉ đếm một lần, nên nhân trước rồi cộng: 1 + 6 × 3 = 1 + 18 = 19.', 'Right! The first stick is counted only once. Multiply first, then add: 1 + 6 × 3 = 1 + 18 = 19.') },
              { text: q('21', '21'), feedback: q('21 là (1 + 6) × 3, tức con đã cộng trước. Không có ngoặc phải nhân 6 × 3 trước.', '21 is (1 + 6) × 3, adding first. Without brackets, multiply 6 × 3 first.') },
              { text: q('20', '20'), feedback: q('20 là lấy 10 × 2. Gấp đôi số hình vuông không làm gấp đôi que đầu tiên, con tính lại 1 + 6 × 3 nhé.', '20 comes from 10 × 2. Doubling the squares does not double the first matchstick, so recalculate 1 + 6 × 3.') }
            ],
            explain: q('Thay n = 6 vào 1 + n × 3: nhân trước được 6 × 3 = 18, rồi cộng 1 được 19.', 'Put n = 6 into 1 + n × 3: multiply first to get 18, then add 1 to get 19.') }
        ]
      },

      apply: {
        intro: q('Biểu thức chứa chữ giúp con tính nhanh chu vi mảnh vườn, khung ảnh hay tiền mua vé.', 'Expressions with letters help you quickly find the perimeter of a garden or a frame, or the cost of tickets.'),
        questions: [
          { id: 'a-fence', type: 'mcq', kind: 'connect',
            prompt: q('Mảnh vườn hình chữ nhật dài 8 m, rộng 5 m. Mua cuộn lưới dài mấy mét để rào kín 4 cạnh?', 'A rectangular garden is 8 m long and 5 m wide. How many metres of netting close all 4 sides?'),
            figure: { svg: picGarden, alt: q('Mảnh vườn hình chữ nhật 8 m và 5 m, viền cam là hàng rào.', 'An 8 m by 5 m rectangular garden; the orange border is the fence.') },
            options: [
              { text: q('26 m', '26 m'), correct: true, feedback: q('Đúng rồi. (8 + 5) × 2 = 13 × 2 = 26 m, đủ rào kín cả 4 cạnh không hở cạnh nào.', 'Yes! (8 + 5) × 2 = 13 × 2 = 26 m, enough to close all 4 sides with no gap.') },
              { text: q('18 m', '18 m'), feedback: q('18 là 8 + 5 × 2, vì con nhân trước nên rào thiếu một cạnh dài 8 m. Phải tính trong ngoặc trước.', '18 is 8 + 5 × 2: you multiplied first, so one 8 m side has no fence. Do the brackets first.') },
              { text: q('13 m', '13 m'), feedback: q('13 m mới là 8 + 5, nửa vòng vườn thôi. Phải nhân 2 cho đủ bốn cạnh.', '13 m is 8 + 5, only half way round. Multiply by 2 for all four sides.') },
              { text: q('40 m', '40 m'), feedback: q('40 là 8 × 5, đó là số ô vuông bên trong vườn. Hàng rào chạy quanh viền.', '40 is 8 × 5, the squares inside the garden. The fence goes round the edge.') }
            ],
            explain: q('P = (a + b) × 2 = (8 + 5) × 2 = 26 m.', 'P = (a + b) × 2 = (8 + 5) × 2 = 26 m.') },

          { id: 'a-frame', type: 'mcq', kind: 'real-world',
            prompt: q('An cắt 4 thanh gỗ bằng nhau, mỗi thanh dài 15 cm để ghép khung vuông. Tổng chiều dài 4 thanh là bao nhiêu?', 'An cuts 4 equal wooden strips, each 15 cm long, to build a square frame. What is their total length?'),
            options: [
              { text: q('60 cm', '60 cm'), correct: true, feedback: q('Chính xác. 4 thanh dài 15 cm ghép thành khung vuông: P = a × 4 = 15 × 4 = 60 cm.', 'Yes! 4 strips of 15 cm make the square frame: P = a × 4 = 15 × 4 = 60 cm.') },
              { text: q('30 cm', '30 cm'), feedback: q('30 là 15 × 2, mới đủ hai thanh. Khung vuông cần đủ 4 thanh bằng nhau.', '30 is 15 × 2, only two strips. A square frame needs all 4 equal strips.') },
              { text: q('19 cm', '19 cm'), feedback: q('19 là 15 + 4. Công thức là a × 4 nên phải nhân chứ không cộng.', '19 is 15 + 4. The formula is a × 4, so multiply, do not add.') },
              { text: q('225 cm', '225 cm'), feedback: q('225 là 15 × 15. Khung chỉ có 4 thanh.', '225 is 15 × 15. The frame has only 4 strips.') }
            ],
            explain: q('Hình vuông cạnh a có chu vi P = a × 4.', 'A square with side a has perimeter P = a × 4.') },

          { id: 'a-ticket', type: 'mcq', kind: 'real-world',
            prompt: q('Mỗi vé xem xiếc giá a nghìn đồng. Nhà con mua 4 vé. Biểu thức nào cho biết số tiền phải trả?', 'Each circus ticket costs “a” thousand dong. Your family buys 4 tickets. Which expression gives the cost?'),
            options: [
              { text: q('a × 4 (nghìn đồng)', 'a × 4 (thousand dong)'), correct: true, feedback: q('Hay lắm. Giá một vé lấy 4 lần là a × 4. Nếu a = 50 thì phải trả 200 nghìn đồng.', 'Right! One ticket’s price taken 4 times: a × 4. If a = 50, you pay 200 thousand dong.') },
              { text: q('a + 4 (nghìn đồng)', 'a + 4 (thousand dong)'), feedback: q('a + 4 là giá một vé cộng thêm 4 nghìn. Mua 4 vé thì con phải lấy giá một vé nhân 4.', 'a + 4 is one ticket plus 4 thousand. For 4 tickets, one ticket’s price is taken 4 times.') },
              { text: q('4 × 4 (nghìn đồng)', '4 × 4 (thousand dong)'), feedback: q('4 × 4 là coi mỗi vé giá 4 nghìn. Giá một vé là a nghìn đồng, chưa chắc đã là 4.', '4 × 4 treats each ticket as 4 thousand. One ticket costs “a” thousand dong, and a may not be 4.') }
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
          { id: 'value-six', front: q('Với a = 6, biểu thức 7 + a có giá trị bằng bao nhiêu? Vì sao?', 'If a = 6, what is 7 + a? Why?'),
            back: q('13, vì thay a bằng 6 rồi cộng: 7 + 6 = 13.', '13, because you put 6 in for a and add: 7 + 6 = 13.') },
          { id: 'brackets-first', front: q('Tính (a + b) × 2 với a = 4, b = 1 như thế nào?', 'How do you work out (a + b) × 2 with a = 4, b = 1?'),
            back: q('Tính trong ngoặc trước: (4 + 1) × 2 = 5 × 2 = 10.', 'Brackets first: (4 + 1) × 2 = 5 × 2 = 10.') },
          { id: 'not-53', front: q('Vì sao 7 × a với a = 2 không bằng 72?', 'Why is 7 × a not 72 when a = 2?'),
            back: q('Vì phải giữ dấu ×: 7 × 2 = 14. Số 72 là viết hai số cạnh nhau.', 'Because the × sign stays: 7 × 2 = 14. 72 is just the two numbers side by side.') },
          { id: 'square-formula', front: q('Vì sao chu vi hình vuông là a × 4?', 'Why is the perimeter of a square a × 4?'),
            back: q('Hình vuông có 4 cạnh bằng nhau, mỗi cạnh dài a nên ta có a + a + a + a = a × 4.', 'A square has 4 equal sides of a: a + a + a + a = a × 4.'),
            figure: { svg: picSqA, alt: q('Hình vuông cạnh a: P = a × 4.', 'Square with side a: P = a × 4.') } },
          { id: 'match-row', front: q('Xếp 3 hình vuông que diêm nối nhau cần mấy que? Vì sao?', 'How many sticks for 3 joined matchstick squares? Why?'),
            back: q('10 que, gồm 1 que đầu và 3 lần thêm 3 que, tức là 1 + 3 × 3 = 10.', '10 sticks: the first one, then 3 more three times: 1 + 3 × 3 = 10.') },
          { id: 'grade3-link', front: q('Ở lớp 3 con tính chu vi hình chữ nhật 5 cm, 2 cm thế nào? Giờ viết gọn ra sao?', 'In grade 3, how did you find the perimeter of a 5 cm by 2 cm rectangle? How do you write it now?'),
            back: q('(5 + 2) × 2 = 14 cm. Giờ con viết công thức chung là P = (a + b) × 2.', '(5 + 2) × 2 = 14 cm. Now you write it for any rectangle: P = (a + b) × 2.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
