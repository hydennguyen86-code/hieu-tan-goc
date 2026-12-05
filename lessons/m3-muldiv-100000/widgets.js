/* [Opus] m3-muldiv-100000 widgets: "muldiv-lab" = máy đặt tính nhân, chia trong phạm vi 100 000 (Toán 3 KNTT, Chủ đề 14, Bài 70–72),
 * with a "Con tự làm" mode (the child writes each digit and a wrong digit is named) and a "Chọn phép tính" view (× or :).
 * The pure model is KL.widgets['m3-muldiv-100000/muldiv-lab'].model (no DOM), also used by the lesson pictures:
 *   mulSteps(a, d), divSteps(a, d) -> { op, a, b, result, steps: [...] }; check / inverse (thử lại);
 *   diagnoseMul(a, d, col, digit), diagnoseDiv(a, d, step, digit) -> null when right, else { kind, vi, en } (the usual mistakes;
 *   the last column of × takes the whole total, which can have two digits: the widget lets the child tap one or two digits there);
 *   columnSvg(a, d, opts), divSvg(a, d, opts) -> SVG STRINGS of the written calculation as in a Vietnamese grade 3 exercise book;
 *   STORIES + storyOp + barSvg(story) -> word problems drawn as bar diagrams.
 * Same written methods as m3-ops-10000 (multiply from the right: "3 nhân 7 bằng 21, viết 1, nhớ 2"; divide from the left: the
 * dividend, a vertical bar, the divisor, the quotient under it, and under the dividend only the remainders with the digit brought
 * down), extended to five digits.
 * Counted marks (for tests): <text class="carry">, <text class="dg-res">, <text class="dg-q">, <text class="dg-rem">,
 * bars <rect class="bar" data-role data-value>, <text class="q-mark">. */
(function (root) {
  'use strict';
  var KL = root.KL;
  var MAX = 100000;
  var INK = '#1e293b', RED = '#dc2626', HI = '#f59e0b', MUTED = '#64748b', GREEN = '#15803d', PURPLE = '#7e22ce';

  /* index = power of ten: 0 ones ... 4 ten thousands */
  var PLACES = [
    { id: 'ones',         vi: 'hàng đơn vị',      en: 'ones',          fill: '#ffedd5', ink: '#c2410c' },
    { id: 'tens',         vi: 'hàng chục',        en: 'tens',          fill: '#dcfce7', ink: '#15803d' },
    { id: 'hundreds',     vi: 'hàng trăm',        en: 'hundreds',      fill: '#dbeafe', ink: '#1d4ed8' },
    { id: 'thousands',    vi: 'hàng nghìn',       en: 'thousands',     fill: '#ede9fe', ink: '#6d28d9' },
    { id: 'tenThousands', vi: 'hàng chục nghìn',  en: 'ten thousands', fill: '#ffe4e6', ink: '#be123c' },
    { id: 'hundredThousands', vi: 'hàng trăm nghìn', en: 'hundred thousands', fill: '#fef3c7', ink: '#b45309' }
  ];

  function fail(msg) { throw new Error('m3-muldiv-100000: ' + msg); }
  function isN(n) { return typeof n === 'number' && Math.floor(n) === n && n >= 0 && n <= MAX; }
  function isDigit(d) { return typeof d === 'number' && Math.floor(d) === d && d >= 2 && d <= 9; }
  /** 42357 -> '42 357' (groups of three with a space, as in the textbook) */
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, ' '); }
  /** digits from the right: 42357 -> [7, 5, 3, 2, 4] (index = place) */
  function digitsOf(n) { return String(n).split('').reverse().map(Number); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function f1(v) { return +(+v).toFixed(1); }

  /* ---------- the two written calculations ---------- */

  /** a × d (d = 2..9), from the right. Each step: { col, digit, product, carryIn, total, write, carryOut, say }.
   *  The leftmost column writes its whole total (2 × 6 + 1 = 13: "viết 13"), as children write it. */
  function mulSteps(a, d) {
    if (!isN(a) || a < 1 || !isDigit(d) || a * d > MAX) fail('mulSteps needs a whole number a >= 1, a digit d (2..9) and a × d <= 100 000');
    var da = digitsOf(a), n = da.length, c = 0, steps = [];
    for (var i = 0; i < n; i++) {
      var x = da[i], p = x * d, total = p + c, last = i === n - 1, write = last ? total : total % 10, out = last ? 0 : Math.floor(total / 10);
      steps.push({ col: i, place: PLACES[i].id, digit: x, product: p, carryIn: c, total: total, write: write, carryOut: out, say: {
        vi: d + ' nhân ' + x + ' bằng ' + p + (c ? ', thêm ' + c + ' bằng ' + total : '') + ', viết ' + write + (out ? ', nhớ ' + out : '') + '.',
        en: d + ' times ' + x + ' is ' + p + (c ? ', plus ' + c + ' is ' + total : '') + '. Write ' + write + (out ? ', carry ' + out : '') + '.' } });
      c = out;
    }
    return { op: 'x', a: a, b: d, result: a * d, steps: steps };
  }

  /** a : d (d = 2..9), from the LEFT. Each step: { end (index of the last digit of a used, from the left), partial, q, product,
   *  rem, brought (digit brought down, null for the first step), line: { text, end } (what is written under a for that step) }.
   *  Returns { quotient, remainder, remLine: { text, end } (the last remainder, written last) }. */
  function divSteps(a, d) {
    if (!isN(a) || a < 1 || !isDigit(d)) fail('divSteps needs a whole number 1..100 000 and a digit d (2..9)');
    var s = String(a), n = s.length, k = 0, partial = 0, steps = [], qs = '', rem = 0;
    do { partial = partial * 10 + Number(s[k]); k++; } while (partial < d && k < n);
    var first = true;
    for (;;) {
      var q = Math.floor(partial / d), prod = q * d, prevRem = rem, vi, en;
      rem = partial - prod;
      if (first) {
        vi = (k > 1 ? s[0] + ' bé hơn ' + d + ' nên lấy ' + partial + '. ' : '');
        en = (k > 1 ? s[0] + ' is less than ' + d + ', so take ' + partial + '. ' : '');
      } else {
        vi = 'Hạ ' + s[k - 1] + ', được ' + partial + '; ';
        en = 'Bring down ' + s[k - 1] + ' to make ' + partial + '. ';
      }
      vi += partial + ' chia ' + d + ' được ' + q + ', viết ' + q + '. ' + q + ' nhân ' + d + ' bằng ' + prod + '; ' + partial + ' trừ ' + prod + ' bằng ' + rem + '.';
      en += partial + ' divided by ' + d + ' is ' + q + '. Write ' + q + '. ' + q + ' times ' + d + ' is ' + prod + '. ' + partial + ' minus ' + prod + ' is ' + rem + '.';
      steps.push({ end: k - 1, partial: partial, q: q, product: prod, rem: rem, brought: first ? null : Number(s[k - 1]),
        line: first ? null : { text: String(prevRem) + s[k - 1], end: k - 1 }, say: { vi: vi, en: en } });
      qs += q;
      first = false;
      if (k >= n) break;
      partial = rem * 10 + Number(s[k]);
      k++;
    }
    return { op: ':', a: a, b: d, quotient: Number(qs), remainder: rem, result: { q: Number(qs), r: rem },
      remLine: { text: String(rem), end: n - 1 }, steps: steps };
  }

  /** Thử lại: × is checked with :, and : with × (plus the remainder, which must be less than the divisor). */
  function check(op, a, d, result) {
    if (op === 'x') return Number.isInteger(result) && result % d === 0 && result / d === a;
    var q = typeof result === 'number' ? result : result.q, r = typeof result === 'number' ? 0 : result.r;
    return Number.isInteger(q) && Number.isInteger(r) && r >= 0 && r < d && q * d + r === a;
  }
  /** The "thử lại" line shown to the child. */
  function inverse(op, a, d, result) {
    if (op === 'x') {   // computed from the result, so a wrong product never shows a true-looking check
      var back = Math.floor(result / d), left = result % d;
      return { vi: fmt(result) + ' : ' + d + ' = ' + fmt(back) + (left ? ' (dư ' + left + ')' : ''), en: fmt(result) + ' ÷ ' + d + ' = ' + fmt(back) + (left ? ' r ' + left : '') };
    }
    var q = typeof result === 'number' ? result : result.q, r = typeof result === 'number' ? 0 : result.r, t = fmt(q) + ' × ' + d + (r ? ' + ' + r : '') + ' = ' + fmt(q * d + r);
    return { vi: t, en: t };
  }
  /** Places of the quotient that are 0 after the first digit (the "thương có chữ số 0" skill). */
  function zeroDigits(a, d) { return divSteps(a, d).steps.filter(function (s, i) { return i > 0 && s.q === 0; }).length; }
  function carries(a, d) { return mulSteps(a, d).steps.filter(function (s) { return s.carryOut; }).length; }

  /* ---------- the usual mistakes, computed (for distractors and feedback) ---------- */
  /** × without carrying: each place keeps only the last digit of its product (the leftmost keeps its whole product). */
  function mulNoCarry(a, d) {
    var da = digitsOf(a), s = '';
    for (var i = 0; i < da.length; i++) s = (i === da.length - 1 ? String(da[i] * d) : String((da[i] * d) % 10)) + s;
    return Number(s);
  }
  /** × adding the carry BEFORE multiplying: (digit + carry) × d. */
  function mulCarryFirst(a, d) {
    var da = digitsOf(a), c = 0, s = '';
    for (var i = 0; i < da.length; i++) {
      var t = (da[i] + c) * d, last = i === da.length - 1;
      s = (last ? String(t) : String(t % 10)) + s;
      c = last ? 0 : Math.floor(t / 10);
    }
    return Number(s);
  }
  /** : leaving out the 0s of the quotient after its first digit. */
  function divNoZero(a, d) {
    var st = divSteps(a, d).steps, s = '';
    st.forEach(function (x, i) { if (i === 0 || x.q !== 0) s += x.q; });
    return Number(s);
  }

  /* ---------- "Con tự làm": name the mistake ---------- */
  /** × : the child writes the digit of column col (from the right). null when right. */
  function diagnoseMul(a, d, col, digit) {
    var all = mulSteps(a, d).steps;
    if (typeof col !== 'number' || Math.floor(col) !== col || col < 0 || col >= all.length) fail('diagnoseMul: no column ' + col);
    var s = all[col], x = s.digit, c = s.carryIn, last = col === all.length - 1;
    if (digit === s.write) return null;
    if (c && digit === (last ? s.product : s.product % 10)) return { kind: 'forgot-carry', vi: 'Con quên cộng ' + c + ' đã nhớ. ' + d + ' × ' + x + ' = ' + s.product + ', rồi thêm ' + c + '.', en: 'You forgot the carried ' + c + '. ' + d + ' × ' + x + ' = ' + s.product + ', then add ' + c + '.' };
    if (c && digit === (last ? (x + c) * d : ((x + c) * d) % 10)) return { kind: 'carry-first', vi: 'Con cộng số nhớ trước rồi mới nhân. Phải nhân trước: ' + d + ' × ' + x + ' = ' + s.product + ', rồi mới thêm ' + c + '.', en: 'You added the carry before multiplying. Multiply first: ' + d + ' × ' + x + ' = ' + s.product + ', then add ' + c + '.' };
    if (!last && s.total >= 10 && digit === Math.floor(s.total / 10)) return { kind: 'wrote-tens', vi: 'Con viết chữ số hàng chục của ' + s.total + '. Chỉ viết chữ số hàng đơn vị, còn ' + Math.floor(s.total / 10) + ' thì nhớ sang trái.', en: 'You wrote the tens digit of ' + s.total + '. Write only its ones digit and carry ' + Math.floor(s.total / 10) + ' to the left.' };
    if (last && s.total >= 10 && digit === s.total % 10) return { kind: 'last-ones', vi: 'Đây là hàng cuối, không còn hàng nào để nhớ sang. Con viết cả hai chữ số.', en: 'This is the last place, so there is nowhere to carry to. Write both digits.' };
    return { kind: 'other', vi: 'Chưa đúng. Con tính lại: ' + d + ' × ' + x + (c ? ', rồi thêm ' + c + ' đã nhớ' : '') + '.', en: 'Not yet. Work it out again: ' + d + ' × ' + x + (c ? ', then add the carried ' + c : '') + '.' };
  }
  /** : : the child writes the quotient digit of division step k. null when right. */
  function diagnoseDiv(a, d, k, digit) {
    var all = divSteps(a, d).steps;
    if (typeof k !== 'number' || Math.floor(k) !== k || k < 0 || k >= all.length) fail('diagnoseDiv: no step ' + k);
    var s = all[k];
    if (digit === s.q) return null;
    // a bring-down smaller than the divisor: any digit but 0 is the "forgot the 0" mistake, named before too-big
    if (s.partial < d) return { kind: 'zero', vi: s.partial + ' bé hơn ' + d + ' nên không chia được, viết 0 vào thương.', en: s.partial + ' is less than ' + d + ', so write 0 in the answer.' };
    if (digit * d > s.partial) return { kind: 'too-big', vi: digit + ' × ' + d + ' = ' + digit * d + ', lớn hơn ' + s.partial + '. Con chọn số bé hơn.', en: digit + ' × ' + d + ' = ' + digit * d + ', more than ' + s.partial + '. Choose a smaller number.' };
    return { kind: 'too-small', vi: 'Còn dư ' + (s.partial - digit * d) + ', không bé hơn ' + d + ' nên vẫn chia tiếp được. Con chọn số lớn hơn.', en: (s.partial - digit * d) + ' would be left, which is not less than ' + d + ', so you can divide more. Choose a bigger number.' };
  }

  /* ---------- drawing (strings, no DOM) ---------- */
  function txt(x, y, s, size, fill, cls, anchor, weight) {
    return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + size +
      '" font-weight="' + (weight || 800) + '" fill="' + (fill || INK) + '">' + esc(s) + '</text>';
  }

  /** Multiplication in columns as an SVG string. opts: cx (200), y (6), cell (46), size (34), upto (steps shown), hi (column to ring),
   *  wrong (a result to show instead of the true one, without carries). */
  function columnSvg(a, d, opts) {
    opts = opts || {};
    var calc = mulSteps(a, d), steps = calc.steps, cell = opts.cell || 46, size = opts.size || 34, csz = Math.max(20, Math.round(size * 0.62));
    var upto = opts.upto == null ? steps.length : opts.upto, shown = opts.wrong != null ? opts.wrong : calc.result;
    var n = Math.max(String(a).length, String(shown).length), signW = cell * 0.85, total = n * cell + signW, left = (opts.cx == null ? 200 : opts.cx) - total / 2, x0 = left + signW, y0 = opts.y == null ? 6 : opts.y;
    var topY = y0 + csz + 6 + size, botY = topY + size + 12, lineY = botY + 14, resY = lineY + size + 8, bottom = resY + 10;
    function cx(col) { return x0 + (n - 1 - col) * cell + cell / 2; }
    var s = '<g class="column-calc" data-op="x">';
    for (var c = 0; c < n; c++) {
      var P = PLACES[c];
      s += '<rect class="band" data-col="' + c + '" x="' + f1(cx(c) - cell / 2 + 2) + '" y="' + y0 + '" width="' + (cell - 4) + '" height="' + (bottom - y0) +
        '" rx="10" fill="' + P.fill + '"' + (opts.hi === c ? ' stroke="' + HI + '" stroke-width="5"' : '') + '/>';
    }
    digitsOf(a).forEach(function (dg, i) { s += txt(cx(i), topY, dg, size, INK, 'dg-top'); });
    s += txt(cx(0), botY, d, size, INK, 'dg-bot');
    s += txt(left + signW / 2, (topY + botY) / 2 - size * 0.15, '×', size, INK, 'sign');
    s += '<path d="M' + f1(left + 4) + ',' + lineY + ' H' + f1(x0 + n * cell - 2) + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    if (opts.wrong != null) {
      digitsOf(opts.wrong).forEach(function (dg, i) { s += txt(cx(i), resY, dg, size, PLACES[i].ink, 'dg-res'); });
      return s + '</g>';
    }
    var res = digitsOf(calc.result);
    for (var k = 0; k < Math.min(upto, steps.length); k++) {
      var st = steps[k];
      if (k === steps.length - 1) { for (var j = k; j < res.length; j++) s += txt(cx(j), resY, res[j], size, PLACES[j].ink, 'dg-res'); }
      else s += txt(cx(k), resY, st.write, size, PLACES[k].ink, 'dg-res');
      if (st.carryOut) s += txt(cx(k + 1), y0 + csz, st.carryOut, csz, RED, 'carry');
    }
    return s + '</g>';
  }
  function columnHeight(opts) {
    opts = opts || {};
    var size = opts.size || 34, csz = Math.max(20, Math.round(size * 0.62));
    return csz + 6 + size + size + 12 + 14 + size + 8 + 10;
  }

  /** Division written the Vietnamese way, as an SVG string.
   *  opts: x (left edge of the dividend, 30), y (6), cell (36), size (32), upto (steps shown), hi (step to ring; hi === upto also
   *  writes that step's brought-down line, without its quotient digit: the number the child is dividing now), wrongQ (a quotient to show
   *  instead, remainders hidden), rows (shorten the vertical bar). */
  function divSvg(a, d, opts) {
    opts = opts || {};
    var calc = divSteps(a, d), steps = calc.steps, cell = opts.cell || 36, size = opts.size || 32, rowH = size + 10;
    var upto = opts.upto == null ? steps.length : opts.upto, sa = String(a), n = sa.length;
    var x0 = opts.x == null ? 30 : opts.x, y0 = opts.y == null ? 6 : opts.y, xv = x0 + n * cell + 10, rows = steps.length + 1;
    var qx = xv + 18, hi = opts.hi;
    function cx(i) { return x0 + i * cell + cell / 2; }
    function base(r) { return y0 + size + r * rowH; }
    var s = '<g class="div-calc">';
    if (hi != null && hi <= upto && hi < steps.length) {
      var st = steps[hi], from = hi === 0 ? 0 : st.end - st.line.text.length + 1, r0 = hi === 0 ? 0 : hi;
      s += '<rect class="hi" x="' + f1(cx(from) - cell / 2 + 2) + '" y="' + (base(r0) - size + 2) + '" width="' + ((st.end - from + 1) * cell - 4) + '" height="' + (size + 8) +
        '" rx="10" fill="#fef9c3" stroke="' + HI + '" stroke-width="4"/>';
    }
    sa.split('').forEach(function (ch, i) { s += txt(cx(i), base(0), ch, size, INK, 'dg-a'); });
    s += '<path d="M' + xv + ',' + (y0 + 2) + ' V' + (base((opts.rows || rows) - 1) + 10) + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    s += txt(qx, base(0), d, size, INK, 'dg-d', 'start');
    var qlen = opts.wrongQ != null ? String(opts.wrongQ).length : String(calc.quotient).length, qw = size * 0.62;
    s += '<path d="M' + xv + ',' + (base(0) + 12) + ' H' + f1(qx + Math.max(2, qlen) * qw + 16) + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    if (opts.wrongQ != null) {
      String(opts.wrongQ).split('').forEach(function (ch, i) { s += txt(qx + i * qw, base(1), ch, size, RED, 'dg-q', 'start'); });
      return s + '</g>';
    }
    for (var k = 0; k < Math.min(upto, steps.length); k++) {
      var t = steps[k];
      s += txt(qx + k * qw, base(1), t.q, size, PURPLE, 'dg-q', 'start');
      if (t.line) t.line.text.split('').forEach(function (ch, i, arr) { s += txt(cx(t.end - arr.length + 1 + i), base(k), ch, size, INK, 'dg-line'); });
      if (k === steps.length - 1) s += txt(cx(calc.remLine.end), base(k + 1), calc.remLine.text, size, calc.remainder ? RED : INK, 'dg-rem');
    }
    var now = hi != null && hi === upto && hi < steps.length ? steps[hi] : null;
    if (now && now.line) now.line.text.split('').forEach(function (ch, i, arr) { s += txt(cx(now.end - arr.length + 1 + i), base(hi), ch, size, INK, 'dg-line'); });
    return s + '</g>';
  }
  function divHeight(a, d, opts) {
    opts = opts || {};
    var size = opts.size || 32;
    return size + divSteps(a, d).steps.length * (size + 10) + 16;
  }

  /* ---------- word problems: × or : ---------- */
  /** kind: 'times' (n equal groups, find the total: ×), 'gap' (gấp lên n lần: ×), 'share' (chia đều thành n phần, find one: :),
   *  'groups' (each group has b, find how many groups: :), 'reduce' (giảm đi n lần: :). a, b: the numbers in the story. */
  var STORIES = [
    { id: 'times', kind: 'times', a: 16250, b: 4, unit: { vi: 'chiếc bút', en: 'pens' },
      text: { vi: 'Mỗi ngày nhà máy làm 16 250 chiếc bút. Trong 4 ngày nhà máy làm bao nhiêu chiếc bút?', en: 'A factory makes 16 250 pens a day. How many pens does it make in 4 days?' } },
    { id: 'share', kind: 'share', a: 24800, b: 4, unit: { vi: 'quyển sách', en: 'books' },
      text: { vi: 'Có 24 800 quyển sách chia đều cho 4 thư viện. Mỗi thư viện được bao nhiêu quyển sách?', en: '24 800 books are shared equally among 4 libraries. How many books does each library get?' } },
    { id: 'groups', kind: 'groups', a: 18450, b: 5, unit: { vi: 'gói', en: 'packs' },
      text: { vi: 'Có 18 450 quyển vở, đóng mỗi gói 5 quyển. Đóng được bao nhiêu gói vở?', en: '18 450 notebooks are packed 5 to a pack. How many packs are there?' } },
    { id: 'gap', kind: 'gap', a: 12000, b: 3, unit: { vi: 'cây', en: 'trees' },
      text: { vi: 'Tháng 1 trồng 12 000 cây. Tháng 2 trồng gấp 3 lần tháng 1. Tháng 2 trồng bao nhiêu cây?', en: 'In January 12 000 trees are planted. February plants 3 times as many. How many trees in February?' },
      rows: [{ vi: 'Tháng 1', en: 'Jan' }, { vi: 'Tháng 2', en: 'Feb' }] },
    { id: 'reduce', kind: 'reduce', a: 24000, b: 4, unit: { vi: 'l', en: 'l' },
      text: { vi: 'Bể to chứa 24 000 l nước. Số nước ở bể nhỏ bằng số nước ở bể to giảm đi 4 lần. Bể nhỏ chứa bao nhiêu lít nước?', en: 'The big tank holds 24 000 l. The small tank holds the big tank\'s amount made 4 times smaller. How much does the small tank hold?' },
      rows: [{ vi: 'Bể to', en: 'Big' }, { vi: 'Bể nhỏ', en: 'Small' }] }
  ];
  function storyOp(st) { return st.kind === 'times' || st.kind === 'gap' ? 'x' : ':'; }
  function storyAnswer(st) { return storyOp(st) === 'x' ? st.a * st.b : st.a / st.b; }
  function story(id) { for (var i = 0; i < STORIES.length; i++) if (STORIES[i].id === id) return STORIES[i]; return null; }
  /* a bilingual label: Vietnamese line, English line under it (cls goes on the group) */
  function lbl(x, y, vi, en, size, fill, cls) {
    var a = ' x="' + f1(x) + '" text-anchor="middle" fill="' + (fill || INK) + '" font-weight="800"';
    return '<g class="bi-svg' + (cls ? ' ' + cls : '') + '"><text class="vi"' + a + ' y="' + f1(y) + '" font-size="' + size + '">' + esc(vi) + '</text>' +
      '<text class="en"' + a + ' y="' + f1(y + Math.round(size * 1.05)) + '" font-size="' + Math.round(size * 0.9) + '">' + esc(en) + '</text></g>';
  }
  function bar(x, y, w, h, role, value, fill, stroke, dash) {
    return '<rect class="bar" data-role="' + role + '" data-value="' + value + '" x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + h +
      '" rx="4" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"' + (dash ? ' stroke-dasharray="8 6"' : '') + '/>';
  }
  function brace(x1, x2, y, up) {
    var dd = up ? -12 : 12, m = (x1 + x2) / 2;
    return '<path class="q-brace" d="M' + f1(x1) + ',' + f1(y) + ' q0,' + dd + ' 12,' + dd + ' H' + f1(m - 10) + ' l10,' + dd + ' l10,' + (-dd) + ' H' + f1(x2 - 12) + ' q12,0 12,' + (-dd) +
      '" fill="none" stroke="' + RED + '" stroke-width="3" stroke-linejoin="round"/>';
  }
  /** The bar diagram of a story (equal parts drawn equal); 400 wide, height 220 from y. opts: { y=0, answer (write the answer) }. */
  function barSvg(st, opts) {
    opts = opts || {};
    var y = opts.y || 0, s = '', ans = storyAnswer(st), Q = opts.answer ? fmt(ans) : '?', qFill = opts.answer ? GREEN : RED;
    var BF = '#bfdbfe', BS = '#1d4ed8', n = st.b, x0 = 30, W = 340, w = W / n, by = y + 96, i;
    if (st.kind === 'times' || st.kind === 'share' || st.kind === 'groups') {
      if (st.kind === 'groups') {   // only a few groups can be drawn: three groups of b, then the rest of the whole, dashed
        for (i = 0; i < 3; i++) s += bar(x0 + i * 44, by, 44, 40, 'part', st.b, i === 0 ? '#fde68a' : BF, i === 0 ? '#b45309' : BS);
        s += bar(x0 + 132, by, W - 132, 40, 'rest', st.a - 3 * st.b, '#fff', BS, true) + txt(x0 + 132 + (W - 132) / 2, by + 30, '…', 30, MUTED);
      } else for (i = 0; i < n; i++) s += bar(x0 + i * w, by, w, 40, 'part', st.kind === 'times' ? st.a : ans, i === 0 ? '#fde68a' : BF, i === 0 ? '#b45309' : BS);
      if (st.kind === 'times') {
        s += txt(x0 + w / 2, by + 28, fmt(st.a), 20, '#b45309') + brace(x0, x0 + W, by - 8, true) + txt(x0 + W / 2, by - 38, Q, 30, qFill, 'q-mark');
        s += txt(x0 + W / 2, by + 70, n + ' × ' + fmt(st.a), 22, MUTED);
      } else if (st.kind === 'share') {
        s += brace(x0, x0 + W, by - 8, true).replace(RED, INK) + txt(x0 + W / 2, by - 38, fmt(st.a), 24, INK) + txt(x0 + w / 2, by + 30, Q, 26, qFill, 'q-mark');
        s += lbl(x0 + W / 2, by + 70, n + ' phần bằng nhau', n + ' equal parts', 20, MUTED);
      } else {
        s += brace(x0, x0 + W, by - 8, true).replace(RED, INK) + txt(x0 + W / 2, by - 38, fmt(st.a), 24, INK) + txt(x0 + 22, by + 28, String(st.b), 20, '#b45309');
        s += lbl(x0 + W / 2, by + 74, 'mỗi phần ' + st.b + ', có ' + Q + ' phần', 'parts of ' + st.b + ': ' + Q + ' parts', 22, qFill, 'q-mark');
      }
    } else {   // gap / reduce: two rows, the long one is n times the short one
      var big = st.kind === 'gap' ? ans : st.a, small = big / n, xr = 104, Wr = 270, ws = Wr / n, y1 = y + 30, y2 = y + 112, rowA = st.kind === 'gap' ? small : big, r = st.rows;
      s += lbl(54, y1 + 26, r[0].vi, r[0].en, 20, INK) + lbl(54, y2 + 26, r[1].vi, r[1].en, 20, INK);
      if (st.kind === 'gap') {
        s += bar(xr, y1, ws, 40, 'row1', small, '#fde68a', '#b45309') + txt(xr + ws / 2, y1 + 28, fmt(small), 18, '#b45309');
        for (i = 0; i < n; i++) s += bar(xr + i * ws, y2, ws, 40, 'row2', small, BF, BS);
        s += brace(xr, xr + Wr, y2 + 48, false) + txt(xr + Wr / 2, y2 + 94, Q, 28, qFill, 'q-mark');
      } else {
        for (i = 0; i < n; i++) s += bar(xr + i * ws, y1, ws, 40, 'row1', small, BF, BS);
        s += txt(xr + Wr / 2, y1 - 8, fmt(big), 20, INK);
        s += bar(xr, y2, ws, 40, 'row2', small, '#fde68a', '#b45309') + brace(xr, xr + ws, y2 + 48, false) + txt(xr + ws / 2, y2 + 94, Q, 28, qFill, 'q-mark');
      }
      void rowA;
    }
    return s;
  }

  /* examples offered by the widget */
  var EXAMPLES = {
    'x': [[21427, 3], [13052, 6], [16238, 4], [20000, 4]],
    ':': [[36248, 4], [45210, 5], [17435, 4], [25619, 6]]
  };
  function invalid(op, a, d) {
    if (!(a >= 1)) return { vi: 'Số thứ nhất phải lớn hơn 0.', en: 'The first number must be more than 0.' };
    if (op === 'x' && a * d > MAX) return { vi: 'Tích lớn hơn 100 000. Con chọn số nhỏ hơn.', en: 'The product is more than 100 000. Use a smaller number.' };
    return null;
  }

  var model = { MAX: MAX, PLACES: PLACES, EXAMPLES: EXAMPLES, STORIES: STORIES, fmt: fmt, digitsOf: digitsOf,
    mulSteps: mulSteps, divSteps: divSteps, check: check, inverse: inverse, invalid: invalid, carries: carries, zeroDigits: zeroDigits,
    mulNoCarry: mulNoCarry, mulCarryFirst: mulCarryFirst, divNoZero: divNoZero, diagnoseMul: diagnoseMul, diagnoseDiv: diagnoseDiv,
    storyOp: storyOp, storyAnswer: storyAnswer, story: story, barSvg: barSvg,
    columnSvg: columnSvg, columnHeight: columnHeight, divSvg: divSvg, divHeight: divHeight };

  /* ---------- the widget ---------- */
  function muldivLab(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    KL.ui.addStyle('m3-muldiv-100000', '.md5-lab .wk-btn.md5-big{min-height:48px;font-size:1rem;padding:.4rem 1rem;flex:1 1 8rem}' +
      '.md5-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;align-items:flex-end;margin-top:.6rem}.md5-pane[hidden]{display:none}' +
      '.md5-num{display:flex;gap:.25rem;align-items:center}.md5-wheel{display:flex;flex-direction:column;align-items:center;gap:.15rem}' +
      '.md5-wheel button{min-width:44px;min-height:40px;border:2px solid var(--line);background:#fff;border-radius:10px;font-weight:800;font-size:1rem;cursor:pointer}' +
      '.md5-dg{min-width:44px;text-align:center;font-size:1.5rem;font-weight:800;border-radius:10px;padding:.1rem 0}' +
      '.md5-sign{font-size:1.6rem;font-weight:800;padding:0 .3rem}.md5-svg{max-width:440px;margin:0 auto;display:block}' +
      '.md5-lab .wk-seg{flex-wrap:wrap}.md5-story{font-weight:700;line-height:1.45}.md5-row.md5-ops{align-items:stretch}.md5-ops .wk-btn{min-height:54px;font-size:1rem;flex:1 1 8rem;white-space:nowrap}' +
      '.md5-entry{flex:1 1 4rem;min-width:4rem;min-height:48px;display:flex;align-items:center;justify-content:center;font-size:1.5rem;font-weight:800;letter-spacing:.1em;border:2px dashed var(--line);border-radius:10px;background:#fff}' +
      '.md5-pad[hidden]{display:none}.md5-pad .wk-btn{flex:1 1 2.6rem;min-width:44px;min-height:48px;font-size:1.2rem;font-weight:800}.md5-pad-q{flex:1 1 100%}');
    var st = { view: 'calc', op: 'x', a: 21427, d: 3, k: 0, entry: '', checked: false, self: false, oops: null, story: 'times', picked: null, solved: {} };
    var wrap = h('div.md5-lab');
    host.appendChild(wrap);
    function nb(t) { return t.replace(/(\d) (\d{3})/g, '$1 $2'); }   // never break a number across lines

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
    var cPane = h('div.md5-pane', { 'data-role': 'calc-pane' });
    wrap.appendChild(cPane);
    var opSeg = seg({ vi: 'Phép tính', en: 'Operation' }, 'op', function () {
      return [{ value: 'x', label: { vi: 'Nhân ×', en: 'Multiply ×' } }, { value: ':', label: { vi: 'Chia :', en: 'Divide ÷' } }];
    }, function () { return st.op; }, function (v) { st.op = v; st.a = EXAMPLES[v][0][0]; st.d = EXAMPLES[v][0][1]; fresh(); });
    function exLabel(op, p) { return { vi: fmt(p[0]) + (op === 'x' ? ' × ' : ' : ') + p[1], en: fmt(p[0]) + (op === 'x' ? ' × ' : ' ÷ ') + p[1] }; }
    var exSeg = seg({ vi: 'Ví dụ', en: 'Examples' }, 'example', function () {
      return EXAMPLES[st.op].map(function (p, i) { return { value: i, label: exLabel(st.op, p) }; });
    }, function () { var e = EXAMPLES[st.op]; for (var i = 0; i < e.length; i++) if (e[i][0] === st.a && e[i][1] === st.d) return i; return -1; },
    function (i) { st.a = EXAMPLES[st.op][i][0]; st.d = EXAMPLES[st.op][i][1]; fresh(); });
    cPane.appendChild(h('div.wk-controls', null, [opSeg.node, exSeg.node]));
    /* the five-digit number: digit wheels; the one-digit number: a row of buttons 2..9 */
    var aBox = h('div.md5-num', { 'data-role': 'a' });
    function drawWheels() {
      KL.ui.clear(aBox);
      [4, 3, 2, 1, 0].forEach(function (p) {
        var P = PLACES[p], pw = Math.pow(10, p), dg = Math.floor(st.a / pw) % 10;
        function bump(delta) { var v = st.a % 100000, cur = Math.floor(v / pw) % 10, nd = (cur + delta + 10) % 10; st.a = v + (nd - cur) * pw; changed(); }
        aBox.appendChild(h('div.md5-wheel', null, [
          h('button', { type: 'button', 'data-role': 'a-up-' + p, 'aria-label': KL.i18n.plain({ vi: 'Tăng ' + P.vi, en: 'Up: ' + P.en }), onclick: function () { bump(1); } }, '▲'),
          h('div.md5-dg', { style: 'background:' + P.fill + ';color:' + P.ink }, String(dg)),
          h('button', { type: 'button', 'data-role': 'a-down-' + p, 'aria-label': KL.i18n.plain({ vi: 'Giảm ' + P.vi, en: 'Down: ' + P.en }), onclick: function () { bump(-1); } }, '▼')
        ]));
      });
    }
    var dSeg = seg({ vi: 'Số có một chữ số', en: 'One-digit number' }, 'digit', function () {
      return [2, 3, 4, 5, 6, 7, 8, 9].map(function (x) { return { value: x, label: { vi: String(x), en: String(x) } }; });
    }, function () { return st.d; }, function (v) { st.d = v; changed(); });
    var signBox = h('div.md5-sign', { 'data-role': 'sign' });
    cPane.appendChild(h('div.md5-row', null, [h('div.wk-group', null, [bi({ vi: 'Số có năm chữ số', en: 'Five-digit number' }, 'span', 'wk-label'), aBox]), h('div.md5-num', null, [signBox, dSeg.node])]));
    var whoSeg = seg({ vi: 'Ai tính?', en: 'Who works it out?' }, 'who', function () {
      return [{ value: 'machine', label: { vi: 'Máy làm', en: 'The machine' } }, { value: 'self', label: { vi: 'Con tự làm', en: 'You do it' } }];
    }, function () { return st.self ? 'self' : 'machine'; }, function (v) { st.self = v === 'self'; st.k = 0; st.entry = ''; st.checked = false; st.oops = null; draw(); });
    cPane.appendChild(h('div.wk-controls', null, [whoSeg.node]));
    var svgBox = h('div', { 'data-role': 'calc' });
    cPane.appendChild(svgBox);
    var pad = h('div.md5-row.md5-pad', { 'data-role': 'pad' });
    cPane.appendChild(pad);
    var stepBtn = h('button.wk-btn.md5-big', { type: 'button', 'data-role': 'step', onclick: function () { go(1); } }, bi({ vi: 'Bước tiếp', en: 'Next step' }));
    var allBtn = h('button.wk-btn.md5-big', { type: 'button', 'data-role': 'all', onclick: function () { go(99); } }, bi({ vi: 'Hiện hết', en: 'Show all' }));
    var resetBtn = h('button.wk-btn.md5-big', { type: 'button', 'data-role': 'reset', onclick: function () { st.k = 0; st.entry = ''; st.checked = false; st.oops = null; draw(); } }, bi({ vi: 'Làm lại', en: 'Start again' }));
    var checkBtn = h('button.wk-btn.md5-big', { type: 'button', 'data-role': 'check', onclick: function () { st.checked = true; ctx.done('check'); draw(); } }, bi({ vi: 'Thử lại', en: 'Check it' }));
    cPane.appendChild(h('div.md5-row', null, [stepBtn, allBtn, resetBtn, checkBtn]));
    var out = h('div.wk-readout', { 'data-role': 'out' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    cPane.appendChild(out);
    cPane.appendChild(msg);

    function calcNow() { return st.op === 'x' ? mulSteps(st.a, st.d) : divSteps(st.a, st.d); }
    function fresh() { st.k = 0; st.entry = ''; st.checked = false; st.oops = null; drawWheels(); dSeg.draw(); exSeg.draw(); draw(); }
    function changed() { st.k = 0; st.entry = ''; st.checked = false; st.oops = null; drawWheels(); dSeg.draw(); exSeg.draw(); draw(); }
    function finished(self) {
      var c = calcNow();
      if (st.op === 'x' && carries(st.a, st.d) >= 2) ctx.done('mul');
      if (st.op === ':' && zeroDigits(st.a, st.d)) ctx.done('div-zero');
      if (st.op === ':' && c.remainder) ctx.done('rem');
      if (self) ctx.done('self');
    }
    function go(n) {
      if (invalid(st.op, st.a, st.d)) return;
      var c = calcNow();
      st.k = Math.min(c.steps.length, st.k + n);
      draw();
      if (st.k === c.steps.length) finished(false);
    }
    /* the last column of × writes its whole total (maybe two digits): the child taps one or two digits, then "Viết".
     * Every other place takes a single tap. The keypad is the same whatever the answer, so it never gives the answer away. */
    function lastMulCol() { return st.op === 'x' && st.k === calcNow().steps.length - 1; }
    function tapPad(dg) {
      if (!lastMulCol()) { tapDigit(dg); return; }
      if (st.entry.length < 2) st.entry += String(dg);
      st.oops = null;
      draw();
    }
    function tapDigit(dg) {
      var c = calcNow();
      if (st.k >= c.steps.length) return;
      st.entry = '';
      var why = st.op === 'x' ? diagnoseMul(st.a, st.d, st.k, dg) : diagnoseDiv(st.a, st.d, st.k, dg);
      if (why) { st.oops = why; draw(); return; }
      st.oops = null; st.k++;
      draw();
      if (st.k >= c.steps.length) finished(true);
    }
    function draw() {
      KL.ui.clear(svgBox); KL.ui.clear(out); KL.ui.clear(msg); KL.ui.clear(pad);
      signBox.textContent = st.op === 'x' ? '×' : ':';
      var bad = invalid(st.op, st.a, st.d);
      [stepBtn, allBtn, resetBtn, checkBtn].forEach(function (b) { b.disabled = !!bad; });
      stepBtn.hidden = allBtn.hidden = st.self; pad.hidden = !st.self;
      if (bad) { msg.appendChild(bi(bad)); return; }
      var c = calcNow(), n = c.steps.length, done = st.k >= n, H, markup;
      if (st.op === 'x') { H = columnHeight() + 16; markup = columnSvg(st.a, st.d, { y: 8, upto: st.k, hi: done ? null : st.self ? st.k : st.k > 0 ? st.k - 1 : null }); }
      else {
        H = divHeight(st.a, st.d) + 10;
        var x0 = Math.round(200 - (String(st.a).length * 36 + 10 + 18 + Math.max(2, String(c.quotient).length) * 20) / 2);
        markup = divSvg(st.a, st.d, { x: x0, y: 8, upto: st.k, hi: st.self && !done ? st.k : (st.k > 0 && !done ? st.k - 1 : null) });
      }
      var svg = S.create(400, H, { class: 'md5-svg', alt: { vi: 'Phép tính đặt theo cột', en: 'The calculation written in columns' } });
      svg.innerHTML = '<rect width="400" height="' + H + '" rx="16" fill="#f8fafc"/>' + markup;
      svgBox.appendChild(svg);
      var eq = st.op === 'x' ? { vi: fmt(st.a) + ' × ' + st.d + ' = ' + (done ? fmt(c.result) : '?'), en: fmt(st.a) + ' × ' + st.d + ' = ' + (done ? fmt(c.result) : '?') }
        : { vi: fmt(st.a) + ' : ' + st.d + ' = ' + (done ? fmt(c.quotient) + (c.remainder ? ' (dư ' + c.remainder + ')' : '') : '?'), en: fmt(st.a) + ' ÷ ' + st.d + ' = ' + (done ? fmt(c.quotient) + (c.remainder ? ' remainder ' + c.remainder : '') : '?') };
      out.appendChild(bi(eq, 'span', 'wk-value'));
      stepBtn.disabled = done; allBtn.disabled = done; checkBtn.disabled = !done; resetBtn.disabled = st.k === 0 && !st.oops;
      if (st.self && !done) {
        var cur = c.steps[st.k], ask = st.op === 'x'
          ? (function () { var P = PLACES[cur.col]; return { vi: P.vi.charAt(0).toUpperCase() + P.vi.slice(1) + ' viết số mấy?', en: 'What do you write in the ' + P.en + '?' }; })()
          : { vi: cur.partial + ' chia ' + st.d + ' được mấy?', en: 'How many times does ' + st.d + ' go into ' + cur.partial + '?' };
        pad.appendChild(bi(ask, 'div', 'wk-label md5-pad-q'));
        var last = lastMulCol();
        if (last) pad.appendChild(bi({ vi: 'Đây là hàng cuối. Con viết cả kết quả (một hay hai chữ số) rồi bấm “Viết”.', en: 'This is the last place. Write the whole result (one or two digits), then press “Write”.' }, 'div', 'wk-label md5-pad-q'));
        [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].forEach(function (x) { pad.appendChild(h('button.wk-btn', { type: 'button', 'data-digit': String(x), onclick: function () { tapPad(x); } }, h('span', { text: String(x) }))); });
        if (last) {
          pad.appendChild(h('div.md5-entry', { 'data-role': 'entry', 'aria-live': 'polite' }, st.entry || '_'));
          pad.appendChild(h('button.wk-btn', { type: 'button', 'data-role': 'pad-clear', disabled: !st.entry, onclick: function () { st.entry = ''; draw(); } }, bi({ vi: 'Xoá', en: 'Clear' })));
          pad.appendChild(h('button.wk-btn', { type: 'button', 'data-role': 'pad-write', disabled: !st.entry, onclick: function () { tapDigit(Number(st.entry)); } }, bi({ vi: 'Viết', en: 'Write' })));
        }
      }
      var m;
      if (st.oops) m = st.oops;
      else if (st.k === 0) m = st.op === 'x'
        ? { vi: 'Nhân từ phải sang trái, bắt đầu ở hàng đơn vị. ' + (st.self ? 'Con chọn chữ số cần viết.' : 'Bấm “Bước tiếp”.'), en: 'Multiply from right to left, starting with the ones. ' + (st.self ? 'Choose the digit to write.' : 'Press “Next step”.') }
        : { vi: 'Chia từ trái sang phải. ' + (st.self ? 'Con chọn chữ số của thương.' : 'Bấm “Bước tiếp”.'), en: 'Divide from left to right. ' + (st.self ? 'Choose each digit of the answer.' : 'Press “Next step”.') };
      else {
        var s = c.steps[st.k - 1], head = st.op === 'x'
          ? { vi: PLACES[s.col].vi.charAt(0).toUpperCase() + PLACES[s.col].vi.slice(1) + ': ', en: PLACES[s.col].en.charAt(0).toUpperCase() + PLACES[s.col].en.slice(1) + ': ' }
          : { vi: 'Lần chia ' + st.k + ': ', en: 'Step ' + st.k + ': ' };
        m = { vi: (st.self ? 'Đúng rồi! ' : '') + head.vi + s.say.vi, en: (st.self ? 'Right! ' : '') + head.en + s.say.en };
      }
      msg.appendChild(h('div', { 'data-oops': st.oops ? st.oops.kind : null }, bi(m)));
      if (done && st.checked) {
        var inv = inverse(st.op, st.a, st.d, c.result), back = st.op === 'x' ? { vi: 'được thừa số thứ nhất', en: 'gives the first number back' } : { vi: 'được số bị chia', en: 'gives the number we divided back' };
        msg.appendChild(bi({ vi: 'Thử lại: ' + inv.vi + ', ' + back.vi + '. Đúng rồi!', en: 'Check: ' + inv.en + ', ' + back.en + '. Correct!' }, 'div'));
      }
    }

    /* ---------- story pane ---------- */
    var sPane = h('div.md5-pane', { 'data-role': 'story-pane' });
    wrap.appendChild(sPane);
    var storySeg = seg({ vi: 'Bài toán', en: 'Problem' }, 'story', function () {
      return STORIES.map(function (x, i) { return { value: x.id, label: { vi: 'Bài ' + (i + 1) + (st.solved[x.id] ? ' ✓' : ''), en: 'No. ' + (i + 1) + (st.solved[x.id] ? ' ✓' : '') } }; });
    }, function () { return st.story; }, function (v) { st.story = v; st.picked = null; drawStory(); });
    var storyText = h('div.wk-value.md5-story', { 'data-role': 'story-text' });
    var barBox = h('div', { 'data-role': 'bars' });
    var mulBtn = h('button.wk-btn', { type: 'button', 'data-role': 'pick-times', onclick: function () { pick('x'); } }, bi({ vi: '× Phép nhân', en: '× Multiply' }));
    var divBtn = h('button.wk-btn', { type: 'button', 'data-role': 'pick-divide', onclick: function () { pick(':'); } }, bi({ vi: ': Phép chia', en: '÷ Divide' }));
    var sOut = h('div.wk-readout', { 'data-role': 'story-out' });
    var sMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'story-msg' });
    sPane.appendChild(h('div.wk-controls', null, [storySeg.node]));
    sPane.appendChild(storyText);
    sPane.appendChild(barBox);
    sPane.appendChild(h('div.md5-row.md5-ops', null, [mulBtn, divBtn]));
    sPane.appendChild(sOut);
    sPane.appendChild(sMsg);
    function pick(op) {
      var x = story(st.story);
      st.picked = op;
      if (op === storyOp(x)) { st.solved[x.id] = true; if (Object.keys(st.solved).length >= 3) ctx.done('story'); }
      drawStory();
    }
    function drawStory() {
      var x = story(st.story), right = st.picked === storyOp(x), isMul = storyOp(x) === 'x';
      storySeg.draw();
      KL.ui.clear(storyText).appendChild(bi({ vi: nb(x.text.vi), en: nb(x.text.en) }));
      KL.ui.clear(barBox);
      var svg = S.create(400, 220, { class: 'md5-svg', alt: { vi: 'Sơ đồ đoạn thẳng của bài toán, dấu hỏi đỏ là số cần tìm', en: 'A bar diagram of the problem; the red question mark is the number to find' } });
      svg.innerHTML = '<rect width="400" height="220" rx="16" fill="#f8fafc"/>' + barSvg(x, { answer: right });
      barBox.appendChild(svg);
      mulBtn.setAttribute('aria-pressed', st.picked === 'x' ? 'true' : 'false');
      divBtn.setAttribute('aria-pressed', st.picked === ':' ? 'true' : 'false');
      KL.ui.clear(sOut); KL.ui.clear(sMsg);
      var m;
      if (!st.picked) m = { vi: 'Nhìn sơ đồ: số cần tìm là cả đoạn gồm nhiều phần bằng nhau, hay chỉ một phần? Rồi chọn phép tính.', en: 'Look at the diagram: is the unknown the whole of several equal parts, or one part? Then pick.' };
      else if (right) {
        var eq = fmt(x.a) + (isMul ? ' × ' : ' : ') + x.b + ' = ' + fmt(storyAnswer(x));
        sOut.appendChild(bi({ vi: eq + ' (' + x.unit.vi + ')', en: eq.replace(' : ', ' ÷ ') + ' ' + x.unit.en }, 'span', 'wk-value'));
        m = isMul ? { vi: 'Đúng rồi! Có ' + x.b + ' phần bằng nhau, tìm cả đoạn thì làm phép nhân.', en: 'Right! There are ' + x.b + ' equal parts; finding the whole means multiplying.' }
          : { vi: 'Đúng rồi! Biết cả đoạn, tìm một phần hay số phần bằng nhau thì làm phép chia.', en: 'Right! You know the whole; finding one equal part or how many parts means dividing.' };
      } else {
        m = isMul ? { vi: 'Chưa đúng. Dấu hỏi là cả đoạn gồm ' + x.b + ' phần bằng nhau, nên nhân.', en: 'Not yet. The question mark is the whole of ' + x.b + ' equal parts, so multiply.' }
          : { vi: 'Chưa đúng. Cả đoạn đã biết, dấu hỏi chỉ là một phần (hoặc số phần), nên chia.', en: 'Not yet. The whole is known; the question mark is one part (or the number of parts), so divide.' };
      }
      KL.ui.clear(sMsg).appendChild(bi(m));
    }

    function show() {
      cPane.hidden = st.view !== 'calc'; sPane.hidden = st.view !== 'story';
      if (st.view === 'calc') draw(); else drawStory();
    }
    drawWheels(); dSeg.draw();
    show();
    return { destroy: function () {} };
  }
  muldivLab.model = model;

  KL.registerWidget('m3-muldiv-100000/muldiv-lab', muldivLab);
})(typeof window !== 'undefined' ? window : globalThis);
