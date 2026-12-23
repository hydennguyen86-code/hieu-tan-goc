/* [Opus] m3-ops-100000 widgets: "column-lab" = máy đặt tính cộng, trừ trong phạm vi 100 000 (Toán 3 KNTT, Chủ đề 12, Bài 63–65),
 * with a second view "Chọn phép tính": a word problem drawn as a bar diagram (sơ đồ đoạn thẳng); the child picks + or −.
 * The pure model is KL.widgets['m3-ops-100000/column-lab'].model (no DOM), also used by the lesson pictures:
 *   addSteps(a, b), subSteps(a, b) -> { op, a, b, result, steps: [...] }; check / inverse (thử lại);
 *   columnSvg(op, a, b, opts) -> the written calculation as in a Vietnamese grade 3 exercise book (one coloured band per place,
 *   carries small and red); STORIES + storyOp + barSvg(story, opts) -> the word problems and their bar diagrams.
 * Subtraction follows the Vietnamese school method (as in m3-ops-10000): "0 không trừ được 5, lấy 10 trừ 5 bằng 5, viết 5,
 * nhớ 1"; the 1 is then added to the next digit of the number below ("3 thêm 1 bằng 4"). So a 0 in the top number needs no
 * chain of borrowing: each place just takes 10 and carries 1 on.
 * Counted marks (for tests): <text class="carry"> (+ and the "+1" of −), <text class="ten"> (the extra 10 of −),
 * <text class="dg-top|dg-bot|dg-res">, bars <rect class="bar" data-role data-value>, <path class="q-brace" data-of>. */
(function (root) {
  'use strict';
  var KL = root.KL;
  var MAX = 100000;
  var INK = '#1e293b', RED = '#dc2626', HI = '#f59e0b', MUTED = '#64748b', GREEN = '#15803d';

  /* index = power of ten: 0 ones ... 4 ten thousands, 5 hundred thousands (only the 1 of 100 000) */
  var PLACES = [
    { id: 'ones',         vi: 'hàng đơn vị',      en: 'ones',          fill: '#ffedd5', ink: '#c2410c' },
    { id: 'tens',         vi: 'hàng chục',        en: 'tens',          fill: '#dcfce7', ink: '#15803d' },
    { id: 'hundreds',     vi: 'hàng trăm',        en: 'hundreds',      fill: '#dbeafe', ink: '#1d4ed8' },
    { id: 'thousands',    vi: 'hàng nghìn',       en: 'thousands',     fill: '#ede9fe', ink: '#6d28d9' },
    { id: 'tenThousands', vi: 'hàng chục nghìn',  en: 'ten thousands', fill: '#ffe4e6', ink: '#be123c' },
    { id: 'hundredThousands', vi: 'hàng trăm nghìn', en: 'hundred thousands', fill: '#fef3c7', ink: '#b45309' }
  ];

  function fail(msg) { throw new Error('m3-ops-100000: ' + msg); }
  function isN(n) { return typeof n === 'number' && Math.floor(n) === n && n >= 0 && n <= MAX; }
  /** 42357 -> '42 357' (groups of three with a space, as in the textbook) */
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, ' '); }
  /** digits from the right: 42357 -> [7, 5, 3, 2, 4] (index = place) */
  function digitsOf(n) { return String(n).split('').reverse().map(Number); }
  function opOf(op) {
    var o = { '+': '+', '-': '-', '−': '-' }[op];
    if (!o) fail('this lesson only adds and subtracts, got ' + op);
    return o;
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function f1(v) { return +(+v).toFixed(1); }

  /* ---------- the two written calculations ---------- */

  /** a + b, column by column from the right. The leftmost column writes its whole total, as children write it (99 999 + 1: "9 thêm 1 bằng 10, viết 10"),
   *  so it never carries. Each step: { col, top, bottom (null = no digit), carryIn, total, write, carryOut, say }. */
  function addSteps(a, b) {
    if (!isN(a) || !isN(b) || a + b > MAX) fail('addSteps needs whole numbers with a + b <= 100 000');
    var da = digitsOf(a), db = digitsOf(b), n = Math.max(da.length, db.length), c = 0, steps = [];
    for (var i = 0; i < n; i++) {
      var x = i < da.length ? da[i] : null, y = i < db.length ? db[i] : null, xs = x || 0, ys = y || 0;
      var total = xs + ys + c, last = i === n - 1, write = last ? total : total % 10, out = last ? 0 : Math.floor(total / 10);
      var vi, en;
      if (x !== null && y !== null) {
        vi = x + ' cộng ' + y + ' bằng ' + (xs + ys) + (c ? ', thêm ' + c + ' bằng ' + total : '');
        en = x + ' plus ' + y + ' is ' + (xs + ys) + (c ? ', plus ' + c + ' is ' + total : '');
      } else {
        var p = x !== null ? x : y;
        vi = c ? p + ' thêm ' + c + ' bằng ' + total : 'Hạ ' + p;
        en = c ? p + ' plus ' + c + ' is ' + total : 'Bring down ' + p;
      }
      vi += ', viết ' + write + (out ? ', nhớ ' + out : '') + '.';
      en += '. Write ' + write + (out ? ', carry ' + out : '') + '.';
      steps.push({ col: i, place: PLACES[i].id, top: x, bottom: y, carryIn: c, total: total, write: write, carryOut: out, say: { vi: vi, en: en } });
      c = out;
    }
    return { op: '+', a: a, b: b, result: a + b, steps: steps };
  }

  /** a - b, Vietnamese method: when the top digit is too small, take it plus 10 and add 1 to the next digit of b.
   *  Each step: { col, top, bottom, carryIn, under (bottom + carryIn), borrow, topUsed, write, written, carryOut, say }. */
  function subSteps(a, b) {
    if (!isN(a) || !isN(b) || b > a) fail('subSteps needs whole numbers with b <= a <= 100 000');
    var da = digitsOf(a), db = digitsOf(b), n = da.length, c = 0, steps = [], len = String(a - b).length;
    for (var i = 0; i < n; i++) {
      var x = da[i], y = i < db.length ? db[i] : null, under = (y || 0) + c, borrow = x < under, topUsed = borrow ? x + 10 : x, d = topUsed - under;
      var written = i < len, vi = '', en = '';
      if (y === null && c === 0) { vi = 'Hạ ' + x; en = 'Bring down ' + x; }
      else {
        if (y !== null && c) { vi = y + ' thêm 1 bằng ' + under + '; '; en = y + ' plus 1 is ' + under + '. '; }
        if (y === null && c) { vi = 'Nhớ 1; '; en = 'Carry 1. '; }
        if (borrow) {
          vi += x + ' không trừ được ' + under + ', lấy ' + topUsed + ' trừ ' + under + ' bằng ' + d;
          en += x + ' is less than ' + under + ', so take ' + topUsed + ' minus ' + under + ': ' + d;
        } else {
          vi += x + ' trừ ' + under + ' bằng ' + d;
          en += x + ' minus ' + under + ' is ' + d;
        }
      }
      if (written) { vi += ', viết ' + d + (borrow ? ', nhớ 1' : '') + '.'; en += '. Write ' + d + (borrow ? ', carry 1' : '') + '.'; }
      else { vi += '. Số 0 ở đầu thì không viết' + (borrow ? ', nhớ 1' : '') + '.'; en += '. A 0 at the front is not written' + (borrow ? '; carry 1' : '') + '.'; }
      steps.push({ col: i, place: PLACES[i].id, top: x, bottom: y, carryIn: c, under: under, borrow: borrow, topUsed: topUsed, write: d, written: written, carryOut: borrow ? 1 : 0, say: { vi: vi, en: en } });
      c = borrow ? 1 : 0;
    }
    return { op: '-', a: a, b: b, result: a - b, steps: steps };
  }

  function stepsFor(op, a, b) { return opOf(op) === '+' ? addSteps(a, b) : subSteps(a, b); }

  /** Thử lại: true when the result is right, checked with the inverse operation. */
  function check(op, a, b, result) { return opOf(op) === '+' ? result - b === a : result + b === a; }
  /** The "thử lại" line shown to the child: the inverse operation that must give back the first number. */
  function inverse(op, a, b, result) {
    var t = opOf(op) === '+' ? fmt(result) + ' − ' + fmt(b) + ' = ' + fmt(result - b) : fmt(result) + ' + ' + fmt(b) + ' = ' + fmt(result + b);
    return { vi: t, en: t };
  }
  /** How many places carry (+) or take an extra 10 (−). */
  function carries(op, a, b) { return stepsFor(op, a, b).steps.filter(function (s) { return s.carryOut || s.borrow; }).length; }
  /** Places where the top number has a 0 and still has to take 10 (the "trừ qua chữ số 0" skill). */
  function zeroBorrows(a, b) { return subSteps(a, b).steps.filter(function (s) { return s.top === 0 && s.borrow; }).map(function (s) { return s.place; }); }

  /* ---------- the usual mistakes, computed (for distractors and feedback) ---------- */
  /** + without any carry: each place keeps only its last digit. */
  function addNoCarry(a, b) {
    var da = digitsOf(a), db = digitsOf(b), n = Math.max(da.length, db.length), s = '';
    for (var i = 0; i < n; i++) s = (((da[i] || 0) + (db[i] || 0)) % 10) + s;
    return Number(s);
  }
  /** − "smaller from bigger" in each place (no carrying at all). */
  function subReversed(a, b) {
    var da = digitsOf(a), db = digitsOf(b), s = '';
    for (var i = 0; i < da.length; i++) s = Math.abs(da[i] - (db[i] || 0)) + s;
    return Number(s);
  }
  /** − taking 10 when needed but never carrying 1 on to the next place. */
  function subNoCarry(a, b) {
    var da = digitsOf(a), db = digitsOf(b), s = '';
    for (var i = 0; i < da.length; i++) { var y = db[i] || 0; s = (da[i] >= y ? da[i] - y : da[i] + 10 - y) + s; }
    return Number(s);
  }

  /* ---------- drawing (strings, no DOM) ---------- */
  function txt(x, y, s, size, fill, cls, anchor, weight) {
    return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + size +
      '" font-weight="' + (weight || 800) + '" fill="' + (fill || INK) + '">' + esc(s) + '</text>';
  }
  var SIGN = { '+': '+', '-': '−' };

  /** Column calculation (+, −) as an SVG string.
   *  opts: cx (centre, 200), y (top, 6), cell (46), size (34), upto (steps shown; default all), hi (column to ring),
   *        wrong (a result to show instead of the true one, without carries), shift (move the second number this many columns LEFT:
   *        the "lệch hàng" mistake), bands (false = no coloured columns), cols (force the number of columns). */
  function columnSvg(op, a, b, opts) {
    opts = opts || {};
    var o = opOf(op), calc = stepsFor(o, a, b), steps = calc.steps, cell = opts.cell || 46, size = opts.size || 34, csz = Math.max(22, Math.round(size * 0.62));
    var upto = opts.upto == null ? steps.length : opts.upto, shift = opts.shift || 0;
    var shown = opts.wrong != null ? opts.wrong : calc.result;
    var n = opts.cols || Math.max(String(a).length, String(b).length + shift, String(shown).length);
    var signW = cell * 0.85, total = n * cell + signW, left = (opts.cx == null ? 200 : opts.cx) - total / 2, x0 = left + signW, y0 = opts.y == null ? 6 : opts.y;
    var sub = o === '-';
    var topY = y0 + csz + 6 + size, botY = topY + size + 12, subCarryY = botY + csz + 4,
      lineY = (sub ? subCarryY : botY) + 14, resY = lineY + size + 8, bottom = resY + 10;
    function cx(col) { return x0 + (n - 1 - col) * cell + cell / 2; }
    var s = '<g class="column-calc" data-op="' + o + '">';
    if (opts.bands !== false) for (var c = 0; c < n; c++) {
      var P = PLACES[c];
      s += '<rect class="band" data-col="' + c + '" x="' + f1(cx(c) - cell / 2 + 2) + '" y="' + y0 + '" width="' + (cell - 4) + '" height="' + (bottom - y0) +
        '" rx="10" fill="' + P.fill + '"' + (opts.hi === c ? ' stroke="' + HI + '" stroke-width="5"' : '') + '/>';
    }
    digitsOf(a).forEach(function (d, i) { s += txt(cx(i), topY, d, size, INK, 'dg-top'); });
    digitsOf(b).forEach(function (d, i) { s += txt(cx(i + shift), botY, d, size, INK, 'dg-bot'); });
    s += txt(left + signW / 2, (topY + botY) / 2 - size * 0.15, SIGN[o], size, INK, 'sign');
    s += '<path d="M' + f1(left + 4) + ',' + lineY + ' H' + f1(x0 + n * cell - 2) + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    if (opts.wrong != null) {
      digitsOf(opts.wrong).forEach(function (d, i) { s += txt(cx(i), resY, d, size, PLACES[i].ink, 'dg-res'); });
      return s + '</g>';
    }
    var res = digitsOf(calc.result);
    for (var k = 0; k < Math.min(upto, steps.length); k++) {
      var st = steps[k];
      if (sub) {
        if (st.written) s += txt(cx(k), resY, st.write, size, PLACES[k].ink, 'dg-res');
        if (st.borrow) {   // the extra 10 on top, and the 1 added to the next digit below
          s += txt(cx(k) - size * 0.24, y0 + csz, '1', csz, RED, 'ten');
          s += txt(cx(k + 1), subCarryY, '+1', csz, RED, 'carry');
        }
      } else {
        if (k === steps.length - 1) { for (var j = k; j < res.length; j++) s += txt(cx(j), resY, res[j], size, PLACES[j].ink, 'dg-res'); }
        else s += txt(cx(k), resY, st.write, size, PLACES[k].ink, 'dg-res');
        if (st.carryOut) s += txt(cx(k + 1), y0 + csz, st.carryOut, csz, RED, 'carry');
      }
    }
    return s + '</g>';
  }
  /** Height of the box that columnSvg(op, ...) fills, from opts.y. */
  function columnHeight(op, opts) {
    opts = opts || {};
    var size = opts.size || 34, csz = Math.max(22, Math.round(size * 0.62)), sub = opOf(op) === '-';
    return csz + 6 + size + size + 12 + (sub ? csz + 4 : 0) + 14 + size + 8 + 10;
  }

  /* ---------- word problems: choose the operation ---------- */
  /** kind: 'join' (gộp hai phần), 'take' (bớt đi), 'more' (nhiều hơn), 'less' (ít hơn), 'part' (biết tổng và một phần).
   *  a, b: the two numbers in the story; the answer is a + b or a − b. rows: the names of the two bars (more/less), else null. */
  var STORIES = [
    { id: 'join', kind: 'join', a: 32000, b: 25000, unit: { vi: 'kg', en: 'kg' },
      text: { vi: 'Kho A có 32 000 kg gạo, kho B có 25 000 kg gạo. Cả hai kho có bao nhiêu ki-lô-gam gạo?', en: 'Store A has 32 000 kg of rice, store B has 25 000 kg. How much rice in both stores?' },
      parts: [{ vi: 'kho A', en: 'store A' }, { vi: 'kho B', en: 'store B' }] },
    { id: 'take', kind: 'take', a: 48000, b: 15000, unit: { vi: 'cái cốc', en: 'cups' },
      text: { vi: 'Xưởng có 48 000 cái cốc, đã bán 15 000 cái cốc. Xưởng còn lại bao nhiêu cái cốc?', en: 'A workshop has 48 000 cups and sells 15 000. How many cups are left?' },
      parts: [{ vi: 'đã bán', en: 'sold' }, { vi: 'còn lại', en: 'left' }] },
    { id: 'more', kind: 'more', a: 24000, b: 6000, unit: { vi: 'cây', en: 'trees' },
      text: { vi: 'Tổ A trồng 24 000 cây. Tổ B trồng nhiều hơn tổ A 6 000 cây. Tổ B trồng bao nhiêu cây?', en: 'Team A plants 24 000 trees. Team B plants 6 000 more than team A. How many trees does team B plant?' },
      rows: [{ vi: 'Tổ A', en: 'Team A' }, { vi: 'Tổ B', en: 'Team B' }] },
    { id: 'less', kind: 'less', a: 36000, b: 9000, unit: { vi: 'vé', en: 'tickets' },
      text: { vi: 'Tháng 1 bán 36 000 vé. Tháng 2 bán ít hơn tháng 1 là 9 000 vé. Tháng 2 bán bao nhiêu vé?', en: 'In January 36 000 tickets are sold. February sells 9 000 fewer. How many tickets in February?' },
      rows: [{ vi: 'Tháng 1', en: 'Jan' }, { vi: 'Tháng 2', en: 'Feb' }] },
    { id: 'part', kind: 'part', a: 60000, b: 35000, unit: { vi: 'kg', en: 'kg' },
      text: { vi: 'Hai ngày xe chở được 60 000 kg hàng. Ngày đầu chở 35 000 kg. Ngày sau chở bao nhiêu ki-lô-gam?', en: 'In two days a lorry carries 60 000 kg. On day 1 it carries 35 000 kg. How much on day 2?' },
      parts: [{ vi: 'ngày đầu', en: 'day 1' }, { vi: 'ngày sau', en: 'day 2' }] },
    { id: 'missing', kind: 'part', a: 35000, b: 14200, unit: { vi: 'quyển', en: 'books' },
      text: { vi: 'Thư viện có một số quyển sách. Nhập thêm 14 200 quyển thì có 35 000 quyển. Lúc đầu thư viện có bao nhiêu quyển?', en: 'A library has some books. After 14 200 more arrive it has 35 000. How many books were there at first?' },
      parts: [{ vi: 'nhập thêm', en: 'arrived' }, { vi: 'lúc đầu', en: 'at first' }] },
    { id: 'tricky', kind: 'less', a: 26000, b: 7000, unit: { vi: 'ngôi sao', en: 'stars' },
      text: { vi: 'Đội A gấp 26 000 ngôi sao, nhiều hơn đội B 7 000 ngôi sao. Đội B gấp bao nhiêu ngôi sao?', en: 'Team A folds 26 000 stars, 7 000 more than team B. How many stars does team B fold?' },
      rows: [{ vi: 'Đội A', en: 'Team A' }, { vi: 'Đội B', en: 'Team B' }] }
  ];
  /** '+' when the unknown is the whole (gộp, nhiều hơn), '−' when it is a part (bớt, ít hơn, phần còn lại). */
  function storyOp(st) { return st.kind === 'join' || st.kind === 'more' ? '+' : '-'; }
  function storyAnswer(st) { return storyOp(st) === '+' ? st.a + st.b : st.a - st.b; }
  function story(id) { for (var i = 0; i < STORIES.length; i++) if (STORIES[i].id === id) return STORIES[i]; return null; }

  /* a bilingual label like KL.svg.t: Vietnamese line, English line under it */
  function lbl(x, y, vi, en, size, fill, anchor) {
    var a = ' x="' + f1(x) + '" text-anchor="' + (anchor || 'middle') + '" fill="' + (fill || INK) + '" font-weight="800"';
    if (!en || en === vi) return '<text' + a + ' y="' + f1(y) + '" font-size="' + size + '">' + esc(vi) + '</text>';
    return '<g class="bi-svg"><text class="vi"' + a + ' y="' + f1(y) + '" font-size="' + size + '">' + esc(vi) + '</text>' +
      '<text class="en"' + a + ' y="' + f1(y + Math.round(size * 1.05)) + '" font-size="' + Math.round(size * 0.8) + '">' + esc(en) + '</text></g>';
  }
  function bar(x, y, w, h, role, value, fill, stroke, dash) {
    return '<rect class="bar" data-role="' + role + '" data-value="' + value + '" x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + h +
      '" rx="4" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"' + (dash ? ' stroke-dasharray="8 6"' : '') + '/>';
  }
  /* a brace over (above = true) or under the span x1..x2 at height y, with a label */
  function brace(x1, x2, y, up, of) {
    var d = up ? -12 : 12, m = (x1 + x2) / 2;
    return '<path class="q-brace" data-of="' + of + '" d="M' + f1(x1) + ',' + f1(y) + ' q0,' + d + ' 12,' + d + ' H' + f1(m - 10) + ' l10,' + d + ' l10,' + (-d) + ' H' + f1(x2 - 12) + ' q12,0 12,' + (-d) +
      '" fill="none" stroke="' + RED + '" stroke-width="3" stroke-linejoin="round"/>';
  }
  /** The bar diagram (sơ đồ đoạn thẳng) of a story, drawn to scale; 400 wide, height 220 from y. The unknown is marked with a red "?".
   *  opts: { y=0, answer: true (write the answer instead of "?") }. */
  function barSvg(st, opts) {
    opts = opts || {};
    var y = opts.y || 0, s = '', K, x0, A = st.a, B = st.b, ans = storyAnswer(st), Q = opts.answer ? fmt(ans) : '?', qFill = opts.answer ? GREEN : RED;
    var BLUE_F = '#bfdbfe', BLUE_S = '#1d4ed8', YEL_F = '#fde68a', YEL_S = '#b45309';
    if (st.kind === 'join' || st.kind === 'take' || st.kind === 'part') {
      var whole = st.kind === 'join' ? A + B : A, first = st.kind === 'join' ? A : B, second = whole - first;
      x0 = 30; K = 340 / whole;
      var w1 = first * K, w2 = second * K, by = y + 96;
      s += bar(x0, by, w1, 40, 'part1', first, BLUE_F, BLUE_S) + bar(x0 + w1, by, w2, 40, 'part2', second, st.kind === 'take' ? '#fff' : YEL_F, st.kind === 'take' ? MUTED : YEL_S, st.kind === 'take');
      if (st.kind === 'take') s += '<path d="M' + f1(x0 + 6) + ',' + (by + 6) + ' L' + f1(x0 + w1 - 6) + ',' + (by + 34) + ' M' + f1(x0 + w1 - 6) + ',' + (by + 6) + ' L' + f1(x0 + 6) + ',' + (by + 34) + '" stroke="' + RED + '" stroke-width="2" opacity=".3"/>';
      var p = st.parts;
      if (st.kind === 'join') {
        s += txt(x0 + w1 / 2, by + 28, fmt(A), 22, BLUE_S) + txt(x0 + w1 + w2 / 2, by + 28, fmt(B), 22, YEL_S);
        s += lbl(x0 + w1 / 2, by + 66, p[0].vi, p[0].en, 22, BLUE_S) + lbl(x0 + w1 + w2 / 2, by + 66, p[1].vi, p[1].en, 22, YEL_S);
        s += brace(x0, x0 + w1 + w2, by - 8, true, 'whole') + txt(x0 + (w1 + w2) / 2, by - 38, Q, 30, qFill, 'q-mark');
      } else {   // take / part: the whole is known (brace above with its number), one part is known, the other is "?"
        s += brace(x0, x0 + w1 + w2, by - 8, true, 'whole-known').replace(RED, INK) + txt(x0 + (w1 + w2) / 2, by - 38, fmt(A), 24, INK);
        s += txt(x0 + w1 / 2, by + 28, fmt(B), 22, BLUE_S) + txt(x0 + w1 + w2 / 2, by + 30, Q, 28, qFill, 'q-mark');
        s += lbl(x0 + w1 / 2, by + 66, p[0].vi, p[0].en, 22, BLUE_S) + lbl(x0 + w1 + w2 / 2, by + 66, p[1].vi, p[1].en, 22, st.kind === 'take' ? MUTED : YEL_S);
      }
    } else {   // more / less: two rows
      var big = st.kind === 'more' ? A + B : A;
      x0 = 104; K = 270 / big;
      var y1 = y + 30, y2 = y + 112, wa = A * K, wb = B * K, r = st.rows;
      s += lbl(54, y1 + 26, r[0].vi, r[0].en, 22, INK) + lbl(54, y2 + 26, r[1].vi, r[1].en, 22, INK);
      s += bar(x0, y1, wa, 40, 'row1', A, BLUE_F, BLUE_S) + txt(x0 + wa / 2, y1 + 28, fmt(A), 22, BLUE_S);
      if (st.kind === 'more') {
        s += bar(x0, y2, wa, 40, 'row2', A, BLUE_F, BLUE_S) + bar(x0 + wa, y2, wb, 40, 'extra', B, YEL_F, YEL_S);
        s += txt(x0 + wa + wb / 2, y2 - 10, fmt(B), 22, YEL_S);
        s += brace(x0, x0 + wa + wb, y2 + 48, false, 'row2') + txt(x0 + (wa + wb) / 2, y2 + 94, Q, 28, qFill, 'q-mark');
      } else {
        s += bar(x0, y2, wa - wb, 40, 'row2', A - B, BLUE_F, BLUE_S) + bar(x0 + wa - wb, y2, wb, 40, 'missing', B, '#fff', YEL_S, true);
        s += txt(x0 + wa - wb / 2, y2 - 10, fmt(B), 22, YEL_S);
        s += brace(x0, x0 + wa - wb, y2 + 48, false, 'row2') + txt(x0 + (wa - wb) / 2, y2 + 94, Q, 28, qFill, 'q-mark');
      }
    }
    return s;
  }

  /* examples offered by the widget (each one shows something: carries in a row, a 0 on top, 100 000) */
  var EXAMPLES = {
    '+': [[47386, 25748], [35629, 46153], [63154, 5280], [64999, 35001]],
    '-': [[50000, 18735], [90000, 41268], [63482, 21765], [40205, 17638]]
  };

  /** Is the pair allowed in the widget (everything stays within 100 000)? null when fine, else the reason { vi, en }. */
  function invalid(op, a, b) {
    var o = opOf(op);
    if (o === '+' && a + b > MAX) return { vi: 'Tổng lớn hơn 100 000. Con bớt một số đi nhé.', en: 'The sum is more than 100 000. Make a number smaller.' };
    if (o === '-' && b > a) return { vi: 'Số trừ đang lớn hơn số bị trừ. Con đổi lại số khác.', en: 'The number taken away is bigger. Change it.' };
    return null;
  }

  /** "Con tự làm": the child writes the digit of column `col` (from the right). Returns null when right, else what went wrong:
   *  { kind: 'forgot-carry' | 'wrote-tens' | 'whole-last' | 'reversed' | 'other', vi, en }. Kinds (the usual mistakes):
   *  + forgot-carry: wrote (x + y) without the carried 1; wrote-tens: wrote the tens digit of the column sum;
   *    whole-last: in the leftmost column wrote only one digit of a total of 10 or more (nothing is left to carry to);
   *  − reversed: did (bottom − top) instead of taking 10; forgot-carry: took the bottom digit without the carried 1
   *    (checked before "bottom − top without the 1", which is two mistakes at once). Messages never give the digit to write. */
  function diagnose(op, a, b, col, digit) {
    var o = opOf(op), all = stepsFor(o, a, b).steps;
    if (typeof col !== 'number' || Math.floor(col) !== col || col < 0 || col >= all.length) fail('diagnose: no column ' + col);
    var s = all[col];
    if (digit === s.write) return null;
    var x = s.top || 0, y = s.bottom || 0, c = s.carryIn, last = col === all.length - 1;
    if (o === '+') {
      /* only the digits that are there: "5 + 1", not "5 + 0 + 1" when the second number is shorter */
      var sum = [s.top, s.bottom].filter(function (v) { return v !== null; }).join(' + ');
      if (c && digit === (last ? x + y : (x + y) % 10)) return { kind: 'forgot-carry', vi: 'Con quên cộng 1 đã nhớ từ hàng bên phải. Con tính lại ' + sum + ' + 1.', en: 'You forgot the 1 carried from the right. Work out ' + sum + ' + 1 again.' };
      if (s.total >= 10 && !last && digit === Math.floor(s.total / 10)) return { kind: 'wrote-tens', vi: 'Con viết chữ số hàng chục của ' + s.total + '. Chỉ viết chữ số hàng đơn vị, còn 1 thì nhớ sang trái.', en: 'You wrote the tens digit of ' + s.total + '. Write only its ones digit and carry the 1 to the left.' };
      if (s.total >= 10 && last && (digit === s.total % 10 || digit === Math.floor(s.total / 10))) return { kind: 'whole-last', vi: 'Đây là hàng cuối cùng, bên trái không còn hàng nào để nhớ sang. Con viết cả hai chữ số.', en: 'This is the last column: there is nothing on the left to carry to. Write both digits.' };
      return { kind: 'other', vi: 'Chưa đúng. Con cộng lại: ' + sum + (c ? ' + 1 (nhớ)' : '') + '.', en: 'Not yet. Add again: ' + sum + (c ? ' + 1 (carried)' : '') + '.' };
    }
    if (s.borrow && digit === s.under - x) return reversed();
    if (c && digit === (x >= y ? x - y : x + 10 - y)) return { kind: 'forgot-carry', vi: 'Con quên thêm 1 đã nhớ vào số dưới: ' + y + ' thêm 1 bằng ' + s.under + ', rồi mới trừ.', en: 'You forgot to add the carried 1 below: ' + y + ' plus 1 is ' + s.under + ', then subtract.' };
    if (s.borrow && y > x && digit === y - x) return reversed();
    function reversed() { return { kind: 'reversed', vi: 'Con lấy số dưới trừ số trên. ' + x + ' không trừ được ' + s.under + ' thì lấy ' + (x + 10) + ' − ' + s.under + ', rồi nhớ 1.', en: 'You took the top from the bottom. ' + x + ' is less than ' + s.under + ', so take ' + (x + 10) + ' − ' + s.under + ' and carry 1.' }; }
    return { kind: 'other', vi: 'Chưa đúng. ' + (s.borrow ? x + ' không trừ được ' + s.under + ', lấy ' + (x + 10) + ' − ' + s.under + '.' : 'Con trừ lại: ' + x + ' − ' + s.under + '.'),
      en: 'Not yet. ' + (s.borrow ? x + ' is less than ' + s.under + ': take ' + (x + 10) + ' − ' + s.under + '.' : 'Subtract again: ' + x + ' − ' + s.under + '.') };
  }

  var model = { MAX: MAX, diagnose: diagnose, PLACES: PLACES, EXAMPLES: EXAMPLES, STORIES: STORIES, fmt: fmt, digitsOf: digitsOf,
    addSteps: addSteps, subSteps: subSteps, stepsFor: stepsFor, check: check, inverse: inverse, invalid: invalid,
    carries: carries, zeroBorrows: zeroBorrows, addNoCarry: addNoCarry, subReversed: subReversed, subNoCarry: subNoCarry,
    storyOp: storyOp, storyAnswer: storyAnswer, story: story, barSvg: barSvg,
    columnSvg: columnSvg, columnHeight: columnHeight };

  /* ---------- the widget ---------- */
  function columnLab(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    KL.ui.addStyle('m3-ops-100000', '.oc5-lab .wk-btn.oc5-big{min-height:48px;font-size:1rem;padding:.4rem 1rem;flex:1 1 8rem}' +
      '.oc5-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;align-items:flex-end;margin-top:.6rem}.oc5-pane[hidden]{display:none}' +
      '.oc5-num{display:flex;gap:.25rem;align-items:center}.oc5-wheel{display:flex;flex-direction:column;align-items:center;gap:.15rem}' +
      '.oc5-wheel button{min-width:44px;min-height:40px;border:2px solid var(--line);background:#fff;border-radius:10px;font-weight:800;font-size:1rem;cursor:pointer}' +
      '.oc5-dg{min-width:44px;text-align:center;font-size:1.5rem;font-weight:800;border-radius:10px;padding:.1rem 0}' +
      '.oc5-sign{font-size:1.6rem;font-weight:800;padding:0 .3rem}.oc5-svg{max-width:440px;margin:0 auto;display:block}' +
      '.oc5-lab .wk-seg{flex-wrap:wrap}.oc5-story{font-weight:700;line-height:1.45}.oc5-row.oc5-ops{align-items:stretch}.oc5-ops .wk-btn{min-height:54px;font-size:1rem;flex:1 1 8rem;white-space:nowrap}.oc5-pad[hidden]{display:none}.oc5-pad .wk-btn{flex:1 1 2.6rem;min-width:44px;min-height:48px;font-size:1.2rem;font-weight:800}.oc5-pad-q{flex:1 1 100%}');
    var st = { view: 'calc', op: '+', a: 47386, b: 25748, k: 0, checked: false, self: false, oops: null, story: 'join', picked: null, solved: {} };
    var wrap = h('div.oc5-lab');
    host.appendChild(wrap);

    function seg(label, role, options, get, set) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options().forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      return { node: h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]), draw: draw };
    }
    var viewSeg = seg({ vi: 'Chọn chế độ', en: 'Choose a view' }, 'view', function () {
      return [{ value: 'calc', label: { vi: 'Đặt tính', en: 'Columns' } }, { value: 'story', label: { vi: 'Chọn phép tính', en: 'Pick the operation' } }];
    }, function () { return st.view; }, function (v) { st.view = v; show(); });
    wrap.appendChild(h('div.wk-controls', null, [viewSeg.node]));

    /* ---------- calc pane ---------- */
    var cPane = h('div.oc5-pane', { 'data-role': 'calc-pane' });
    wrap.appendChild(cPane);
    /* a number made of five digit wheels (ten thousands ... ones): ▲ / ▼ change one digit, 9 wraps to 0 */
    function wheels(role, get, set) {
      var box = h('div.oc5-num', { 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        [4, 3, 2, 1, 0].forEach(function (p) {
          var P = PLACES[p], pw = Math.pow(10, p), dg = Math.floor(get() / pw) % 10;
          function bump(delta) { var v = get() % 100000, cur = Math.floor(v / pw) % 10, nd = (cur + delta + 10) % 10; set(v + (nd - cur) * pw); draw(); }
          box.appendChild(h('div.oc5-wheel', null, [
            h('button', { type: 'button', 'data-role': role + '-up-' + p, 'aria-label': KL.i18n.plain({ vi: 'Tăng ' + P.vi, en: 'Up: ' + P.en }), onclick: function () { bump(1); } }, '▲'),
            h('div.oc5-dg', { style: 'background:' + P.fill + ';color:' + P.ink, 'data-role': role + '-dg-' + p }, String(dg)),
            h('button', { type: 'button', 'data-role': role + '-down-' + p, 'aria-label': KL.i18n.plain({ vi: 'Giảm ' + P.vi, en: 'Down: ' + P.en }), onclick: function () { bump(-1); } }, '▼')
          ]));
        });
      }
      draw();
      return { node: box, draw: draw };
    }
    var opSeg = seg({ vi: 'Phép tính', en: 'Operation' }, 'op', function () {
      return [{ value: '+', label: { vi: 'Cộng +', en: 'Add +' } }, { value: '-', label: { vi: 'Trừ −', en: 'Subtract −' } }];
    }, function () { return st.op; }, function (v) { st.op = v; st.a = EXAMPLES[v][0][0]; st.b = EXAMPLES[v][0][1]; fresh(); });
    function exLabel(op, p) { var t = fmt(p[0]) + (op === '-' ? ' − ' : ' + ') + fmt(p[1]); return { vi: t, en: t }; }
    var exSeg = seg({ vi: 'Ví dụ', en: 'Examples' }, 'example', function () {
      return EXAMPLES[st.op].map(function (p, i) { return { value: i, label: exLabel(st.op, p) }; });
    }, function () { var e = EXAMPLES[st.op]; for (var i = 0; i < e.length; i++) if (e[i][0] === st.a && e[i][1] === st.b) return i; return -1; },
    function (i) { st.a = EXAMPLES[st.op][i][0]; st.b = EXAMPLES[st.op][i][1]; fresh(); });
    cPane.appendChild(h('div.wk-controls', null, [opSeg.node, exSeg.node]));
    var aWheels = wheels('a', function () { return st.a; }, function (v) { st.a = v; changed(); });
    var bWheels = wheels('b', function () { return st.b; }, function (v) { st.b = v; changed(); });
    var signBox = h('div.oc5-sign', { 'data-role': 'sign' });
    /* the sign stands in front of the second number, so it stays with it when the row wraps on a phone */
    cPane.appendChild(h('div.oc5-row', null, [h('div.wk-group', null, [bi({ vi: 'Số thứ nhất', en: 'First number' }, 'span', 'wk-label'), aWheels.node]),
      h('div.wk-group', null, [bi({ vi: 'Số thứ hai', en: 'Second number' }, 'span', 'wk-label'), h('div.oc5-num', null, [signBox, bWheels.node])])]));
    var svgBox = h('div', { 'data-role': 'calc' });
    cPane.appendChild(svgBox);
    var whoSeg = seg({ vi: 'Ai tính?', en: 'Who works it out?' }, 'who', function () {
      return [{ value: 'machine', label: { vi: 'Máy làm', en: 'The machine' } }, { value: 'self', label: { vi: 'Con tự làm', en: 'You do it' } }];
    }, function () { return st.self ? 'self' : 'machine'; }, function (v) { st.self = v === 'self'; st.k = 0; st.checked = false; st.oops = null; draw(); });
    cPane.insertBefore(h('div.wk-controls', null, [whoSeg.node]), svgBox);
    /* "Con tự làm": a digit pad writes the digit of the current column; a wrong digit is named (forgot the carry, swapped the digits...) */
    var pad = h('div.oc5-row.oc5-pad', { 'data-role': 'pad' });
    function tapDigit(d) {
      var calc = stepsFor(st.op, st.a, st.b);
      if (st.k >= calc.steps.length) return;
      var why = diagnose(st.op, st.a, st.b, st.k, d);
      if (why) { st.oops = why; draw(); return; }
      st.oops = null; st.k++;
      skipUnwritten(calc);
      draw();
      if (st.k >= calc.steps.length) finished(true);
    }
    function skipUnwritten(calc) { while (st.op === '-' && st.k < calc.steps.length && !calc.steps[st.k].written) st.k++; }   // a 0 at the front is not written
    function finished(self) {
      if (st.op === '+' && carries('+', st.a, st.b) >= 2) ctx.done('add');
      if (st.op === '-' && zeroBorrows(st.a, st.b).length) ctx.done('sub-zero');
      if (self) ctx.done('self');
    }
    var stepBtn = h('button.wk-btn.oc5-big', { type: 'button', 'data-role': 'step', onclick: function () { go(1); } }, bi({ vi: 'Bước tiếp', en: 'Next step' }));
    var allBtn = h('button.wk-btn.oc5-big', { type: 'button', 'data-role': 'all', onclick: function () { go(99); } }, bi({ vi: 'Hiện hết', en: 'Show all' }));
    var resetBtn = h('button.wk-btn.oc5-big', { type: 'button', 'data-role': 'reset', onclick: function () { st.k = 0; st.checked = false; st.oops = null; draw(); } }, bi({ vi: 'Làm lại', en: 'Start again' }));
    var checkBtn = h('button.wk-btn.oc5-big', { type: 'button', 'data-role': 'check', onclick: function () { st.checked = true; ctx.done('check'); draw(); } }, bi({ vi: 'Thử lại', en: 'Check it' }));
    cPane.appendChild(pad);
    cPane.appendChild(h('div.oc5-row', null, [stepBtn, allBtn, resetBtn, checkBtn]));
    var out = h('div.wk-readout', { 'data-role': 'out' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    cPane.appendChild(out);
    cPane.appendChild(msg);

    function fresh() { st.k = 0; st.checked = false; st.oops = null; aWheels.draw(); bWheels.draw(); exSeg.draw(); draw(); }
    function changed() { st.k = 0; st.checked = false; st.oops = null; exSeg.draw(); draw(); }
    function go(n) {
      if (invalid(st.op, st.a, st.b)) return;
      var calc = stepsFor(st.op, st.a, st.b);
      st.k = Math.min(calc.steps.length, st.k + n);
      draw();
      if (st.k === calc.steps.length) finished(false);
    }
    function draw() {
      KL.ui.clear(svgBox); KL.ui.clear(out); KL.ui.clear(msg);
      signBox.textContent = st.op === '-' ? '−' : '+';
      var bad = invalid(st.op, st.a, st.b);
      [stepBtn, allBtn, resetBtn, checkBtn].forEach(function (b) { b.disabled = !!bad; });
      stepBtn.hidden = allBtn.hidden = st.self;
      KL.ui.clear(pad); pad.hidden = !st.self;
      if (bad) { msg.appendChild(bi(bad)); return; }
      var calc = stepsFor(st.op, st.a, st.b), n = calc.steps.length, done = st.k >= n, H = columnHeight(st.op) + 16;
      var svg = S.create(400, H, { class: 'oc5-svg', alt: { vi: 'Phép tính đặt theo cột', en: 'The calculation written in columns' } });
      svg.innerHTML = '<rect width="400" height="' + H + '" rx="16" fill="#f8fafc"/>' + columnSvg(st.op, st.a, st.b, { y: 8, upto: st.k, hi: done ? null : st.self ? st.k : st.k > 0 ? st.k - 1 : null });
      svgBox.appendChild(svg);
      var sign = st.op === '-' ? ' − ' : ' + ', eq = fmt(st.a) + sign + fmt(st.b) + ' = ' + (done ? fmt(calc.result) : '?');
      out.appendChild(bi({ vi: eq, en: eq }, 'span', 'wk-value'));
      stepBtn.disabled = done; allBtn.disabled = done; checkBtn.disabled = !done; resetBtn.disabled = st.k === 0 && !st.oops;
      if (st.self && !done) {
        var cur = calc.steps[st.k], Pc = PLACES[cur.col], digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
        /* the leftmost column of a sum writes its whole total: offer 10 … top + bottom + 1 from the digits the child can see, so no extra button gives the answer away */
        if (st.op === '+' && st.k === n - 1) for (var d2 = 10; d2 <= (cur.top || 0) + (cur.bottom || 0) + 1; d2++) digits.push(d2);
        pad.appendChild(bi({ vi: Pc.vi.charAt(0).toUpperCase() + Pc.vi.slice(1) + ' viết số mấy?', en: 'What do you write in the ' + Pc.en + '?' }, 'div', 'wk-label oc5-pad-q'));
        digits.forEach(function (d) { pad.appendChild(h('button.wk-btn', { type: 'button', 'data-digit': String(d), onclick: function () { tapDigit(d); } }, h('span', { text: String(d) }))); });
      }
      var m, sa = String(st.a).length, sb = String(st.b).length;
      if (st.oops) m = st.oops;
      else if (st.k === 0) m = sa !== sb
        ? { vi: 'Đặt thẳng cột: ' + fmt(sa < sb ? st.a : st.b) + ' có ít chữ số hơn nên lùi sang phải, chữ số cuối thẳng hàng đơn vị. ' + (st.self ? 'Con viết từ hàng đơn vị.' : 'Bấm “Bước tiếp”.'),
            en: 'Line up the places: ' + fmt(sa < sb ? st.a : st.b) + ' has fewer digits, so it sits further right, its last digit under the ones. ' + (st.self ? 'Start with the ones.' : 'Press “Next step”.') }
        : { vi: 'Đặt thẳng cột, tính từ phải sang trái, bắt đầu ở hàng đơn vị. ' + (st.self ? 'Con chọn chữ số cần viết.' : 'Bấm “Bước tiếp”.'), en: 'Line up the places and work from right to left, starting with the ones. ' + (st.self ? 'Choose the digit to write.' : 'Press “Next step”.') };
      else { var s = calc.steps[st.k - 1], P = PLACES[s.col]; m = { vi: (st.self ? 'Đúng rồi! ' : '') + P.vi.charAt(0).toUpperCase() + P.vi.slice(1) + ': ' + s.say.vi, en: (st.self ? 'Right! ' : '') + P.en.charAt(0).toUpperCase() + P.en.slice(1) + ': ' + s.say.en }; }
      msg.appendChild(h('div', { 'data-oops': st.oops ? st.oops.kind : null }, bi(m)));
      if (done && st.checked) {
        var inv = inverse(st.op, st.a, st.b, calc.result), first = st.op === '+' ? { vi: 'được số hạng thứ nhất', en: 'gives the first number back' } : { vi: 'được số bị trừ', en: 'gives the starting number back' };
        msg.appendChild(bi({ vi: 'Thử lại: ' + inv.vi + ', ' + first.vi + '. Đúng rồi!', en: 'Check: ' + inv.en + ', ' + first.en + '. Correct!' }, 'div'));
      }
    }

    /* ---------- story pane ---------- */
    var sPane = h('div.oc5-pane', { 'data-role': 'story-pane' });
    wrap.appendChild(sPane);
    var storySeg = seg({ vi: 'Bài toán', en: 'Problem' }, 'story', function () {
      return STORIES.map(function (x, i) { return { value: x.id, label: { vi: 'Bài ' + (i + 1) + (st.solved[x.id] ? ' ✓' : ''), en: 'No. ' + (i + 1) + (st.solved[x.id] ? ' ✓' : '') } }; });
    }, function () { return st.story; }, function (v) { st.story = v; st.picked = null; drawStory(); });
    var storyText = h('div.wk-value.oc5-story', { 'data-role': 'story-text' });
    var barBox = h('div', { 'data-role': 'bars' });
    var plusBtn = h('button.wk-btn', { type: 'button', 'data-role': 'pick-plus', onclick: function () { pick('+'); } }, bi({ vi: '+ Phép cộng', en: '+ Add' }));
    var minusBtn = h('button.wk-btn', { type: 'button', 'data-role': 'pick-minus', onclick: function () { pick('-'); } }, bi({ vi: '− Phép trừ', en: '− Subtract' }));
    var sOut = h('div.wk-readout', { 'data-role': 'story-out' });
    var sMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'story-msg' });
    sPane.appendChild(h('div.wk-controls', null, [storySeg.node]));
    sPane.appendChild(storyText);
    sPane.appendChild(barBox);
    sPane.appendChild(h('div.oc5-row.oc5-ops', null, [plusBtn, minusBtn]));
    sPane.appendChild(sOut);
    sPane.appendChild(sMsg);
    function pick(op) {
      var x = story(st.story);
      st.picked = op;
      if (op === storyOp(x)) {
        st.solved[x.id] = true;
        if (Object.keys(st.solved).length >= 3) ctx.done('story');
      }
      drawStory();
    }
    function nb(t) { return t.replace(/(\d) (\d{3})/g, '$1\u00a0$2'); }
    function drawStory() {
      var x = story(st.story), right = st.picked === storyOp(x), wholeUnknown = storyOp(x) === '+';
      storySeg.draw();
      KL.ui.clear(storyText).appendChild(bi({ vi: nb(x.text.vi), en: nb(x.text.en) }));   // never break a number across lines
      KL.ui.clear(barBox);
      var svg = S.create(400, 220, { class: 'oc5-svg', alt: { vi: 'Sơ đồ đoạn thẳng của bài toán, dấu hỏi đỏ là số cần tìm', en: 'A bar diagram of the problem; the red question mark is the number to find' } });
      svg.innerHTML = '<rect width="400" height="220" rx="16" fill="#f8fafc"/>' + barSvg(x, { answer: right });
      barBox.appendChild(svg);
      plusBtn.setAttribute('aria-pressed', st.picked === '+' ? 'true' : 'false');
      minusBtn.setAttribute('aria-pressed', st.picked === '-' ? 'true' : 'false');
      KL.ui.clear(sOut); KL.ui.clear(sMsg);
      var m;
      if (!st.picked) m = { vi: 'Nhìn dấu hỏi đỏ: số cần tìm là cả đoạn hay chỉ một phần? Rồi chọn phép tính.', en: 'Look at the red question mark: is the unknown the whole bar or only a part? Then pick.' };
      else if (right) {
        var eq = fmt(x.a) + (wholeUnknown ? ' + ' : ' − ') + fmt(x.b) + ' = ' + fmt(storyAnswer(x));
        sOut.appendChild(bi({ vi: eq + ' (' + x.unit.vi + ')', en: eq + ' ' + x.unit.en }, 'span', 'wk-value'));
        m = wholeUnknown ? { vi: 'Đúng rồi! Số cần tìm là cả đoạn dài, gồm hai phần, nên làm phép cộng.', en: 'Right! The unknown is the whole bar, made of two parts, so we add.' }
          : { vi: 'Đúng rồi! Số cần tìm chỉ là một phần của đoạn dài, nên làm phép trừ.', en: 'Right! The unknown is only one part of the long bar, so we subtract.' };
      } else {
        m = wholeUnknown ? { vi: 'Chưa đúng. Dấu hỏi nằm trên cả đoạn dài. Tìm cả đoạn thì gộp hai phần lại.', en: 'Not yet. The question mark covers the whole bar. To find a whole, put the parts together.' }
          : { vi: 'Chưa đúng. Dấu hỏi chỉ là một phần. Lấy cả đoạn bớt đi phần đã biết.', en: 'Not yet. The question mark is only a part. Take the known part away from the whole.' };
        if (x.id === 'tricky') m = { vi: m.vi + ' Đọc kĩ: đội A nhiều hơn, vậy đội B ít hơn.', en: m.en + ' Read carefully: team A has more, so team B has fewer.' };
      }
      KL.ui.clear(sMsg).appendChild(bi(m));
    }

    function show() {
      cPane.hidden = st.view !== 'calc'; sPane.hidden = st.view !== 'story';
      if (st.view === 'calc') draw(); else drawStory();
    }
    show();
    return { destroy: function () {} };
  }
  columnLab.model = model;

  KL.registerWidget('m3-ops-100000/column-lab', columnLab);
})(typeof window !== 'undefined' ? window : globalThis);
