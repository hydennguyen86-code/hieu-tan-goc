/* [Opus] m3-ops-10000 widgets: "column-calc" = máy đặt tính (cộng, trừ, nhân, chia trong phạm vi 10 000).
 * The pure model is exposed as KL.widgets['m3-ops-10000/column-calc'].model for unit tests and for the lesson figures:
 *   addSteps(a, b), subSteps(a, b), mulSteps(a, d), divSteps(a, d)  -> { op, a, b, result, steps: [...] }
 *   check(op, a, b, result) -> true when the inverse operation gives back the first number (thử lại)
 *   inverse(op, a, b, result) -> { vi, en } the "thử lại" equation
 *   columnSvg(op, a, b, opts), divSvg(a, d, opts) -> SVG markup STRINGS (no DOM): the written calculation as in a
 *   Vietnamese grade 3 exercise book, one coloured band per place, carries small and red.
 * Subtraction follows the Vietnamese school method: "2 không trừ được 6, lấy 12 trừ 6 bằng 6, viết 6, nhớ 1";
 * the 1 is then added to the next digit of the number below ("1 thêm 1 bằng 2").
 * Division is written the Vietnamese way: the dividend on the left, the divisor right of a vertical bar, the quotient
 * under it, and under the dividend only the remainders with the digit brought down ("01", "16", ...).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var MAX = 10000;
  var INK = '#1e293b', RED = '#dc2626', HI = '#f59e0b';

  /* index = power of ten: 0 units, 1 tens, 2 hundreds, 3 thousands, 4 ten thousands */
  var PLACES = [
    { id: 'ones',         vi: 'hàng đơn vị',      en: 'ones',          fill: '#f3e8ff', ink: '#7e22ce' },
    { id: 'tens',         vi: 'hàng chục',        en: 'tens',          fill: '#ffedd5', ink: '#c2410c' },
    { id: 'hundreds',     vi: 'hàng trăm',        en: 'hundreds',      fill: '#dcfce7', ink: '#15803d' },
    { id: 'thousands',    vi: 'hàng nghìn',       en: 'thousands',     fill: '#dbeafe', ink: '#1d4ed8' },
    { id: 'tenThousands', vi: 'hàng chục nghìn',  en: 'ten thousands', fill: '#fee2e2', ink: '#b91c1c' }
  ];

  function fail(msg) { throw new Error('m3-ops-10000: ' + msg); }
  function isN(n) { return typeof n === 'number' && Math.floor(n) === n && n >= 0 && n <= MAX; }
  function isDigit(d) { return typeof d === 'number' && Math.floor(d) === d && d >= 1 && d <= 9; }
  /** 5327 -> '5 327' (groups of three with a space, as in the textbook) */
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, ' '); }
  /** digits from the right: 5327 -> [7, 2, 3, 5] (index = place) */
  function digitsOf(n) { return String(n).split('').reverse().map(Number); }
  function opOf(op) {
    var o = { '+': '+', '-': '-', '−': '-', 'x': 'x', '×': 'x', '*': 'x', ':': ':', '÷': ':', '/': ':' }[op];
    if (!o) fail('unknown operation ' + op);
    return o;
  }

  /* ---------- the four written calculations ---------- */

  /** a + b, column by column from the right. Each step: { col, top, bottom (null = no digit), carryIn, total, write, carryOut, say }. */
  function addSteps(a, b) {
    if (!isN(a) || !isN(b) || a + b > MAX) fail('addSteps needs whole numbers with a + b <= 10 000');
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
    if (!isN(a) || !isN(b) || b > a) fail('subSteps needs whole numbers with b <= a <= 10 000');
    var da = digitsOf(a), db = digitsOf(b), n = da.length, c = 0, steps = [], len = String(a - b).length;
    for (var i = 0; i < n; i++) {
      var x = da[i], y = i < db.length ? db[i] : null, under = (y || 0) + c, borrow = x < under, topUsed = borrow ? x + 10 : x, d = topUsed - under;
      var written = i < len, vi = '', en = '';
      if (y === null && c === 0) { vi = 'Hạ ' + x; en = 'Bring down ' + x; }
      else {
        if (y !== null && c) { vi = y + ' thêm 1 bằng ' + under + '; '; en = y + ' plus 1 is ' + under + '. '; }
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

  /** a x d (d = 1..9), from the right. Each step: { col, digit, product, carryIn, total, write, carryOut, say }. */
  function mulSteps(a, d) {
    if (!isN(a) || !isDigit(d) || a * d > MAX) fail('mulSteps needs a whole number a, a digit d (1..9) and a x d <= 10 000');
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

  /** a : d (d = 1..9), from the LEFT. Each step: { end (index of the last digit of a used, from the left), partial, q, product,
   *  rem, brought (digit brought down, null for the first step), line: { text, end } (what is written under a for that step) }.
   *  Returns { quotient, remainder, remLine: { text, end } (the last remainder, written last) }. */
  function divSteps(a, d) {
    if (!isN(a) || !isDigit(d)) fail('divSteps needs a whole number a <= 10 000 and a digit d (1..9)');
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

  function stepsFor(op, a, b) {
    var o = opOf(op);
    return o === '+' ? addSteps(a, b) : o === '-' ? subSteps(a, b) : o === 'x' ? mulSteps(a, b) : divSteps(a, b);
  }

  /** Thử lại: true when the result is right, checked with the inverse operation.
   *  op ':' takes result = { q, r } or a plain quotient (remainder 0); the remainder must also be less than the divisor. */
  function check(op, a, b, result) {
    var o = opOf(op);
    if (o === '+') return result - b === a;
    if (o === '-') return result + b === a;
    if (o === 'x') return b !== 0 && result % b === 0 && result / b === a;
    var q = typeof result === 'number' ? result : result.q, r = typeof result === 'number' ? 0 : result.r;
    return r >= 0 && r < b && q * b + r === a;
  }
  /** The "thử lại" line shown to the child: the inverse operation that must give back the first number. */
  function inverse(op, a, b, result) {
    var o = opOf(op);
    if (o === '+') return { vi: fmt(result) + ' − ' + fmt(b) + ' = ' + fmt(result - b), en: fmt(result) + ' − ' + fmt(b) + ' = ' + fmt(result - b) };
    if (o === '-') return { vi: fmt(result) + ' + ' + fmt(b) + ' = ' + fmt(result + b), en: fmt(result) + ' + ' + fmt(b) + ' = ' + fmt(result + b) };
    if (o === 'x') return { vi: fmt(result) + ' : ' + b + ' = ' + fmt(result / b), en: fmt(result) + ' ÷ ' + b + ' = ' + fmt(result / b) };
    var q = typeof result === 'number' ? result : result.q, r = typeof result === 'number' ? 0 : result.r;
    var t = fmt(q) + ' × ' + b + (r ? ' + ' + r : '') + ' = ' + fmt(q * b + r);
    return { vi: t, en: t };
  }

  /* ---------- drawing (strings, no DOM) ---------- */
  function txt(x, y, s, size, fill, cls, anchor, weight) {
    return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + size +
      '" font-weight="' + (weight || 800) + '" fill="' + (fill || INK) + '">' + s + '</text>';
  }
  var SIGN = { '+': '+', '-': '−', 'x': '×' };

  /** Column calculation (+, -, x) as an SVG string.
   *  opts: cx (centre, 200), y (top, 6), cell (48), size (36), upto (steps shown; default all), hi (column to ring, default none),
   *        wrong (a result to show instead of the true one, without carries), shift (move the second number this many columns LEFT:
   *        the "lệch hàng" mistake), bands (false = no coloured columns), cols (force the number of columns). */
  function columnSvg(op, a, b, opts) {
    opts = opts || {};
    var o = opOf(op);
    if (o === ':') fail('columnSvg draws +, - and x; use divSvg for division');
    var calc = stepsFor(o, a, b), steps = calc.steps, cell = opts.cell || 48, size = opts.size || 36, csz = Math.max(22, Math.round(size * 0.62));
    var upto = opts.upto == null ? steps.length : opts.upto, shift = opts.shift || 0;
    var shown = opts.wrong != null ? opts.wrong : calc.result;
    var bstr = String(b), n = opts.cols || Math.max(String(a).length, bstr.length + shift, String(shown).length);
    var signW = cell * 0.85, total = n * cell + signW, left = (opts.cx == null ? 200 : opts.cx) - total / 2, x0 = left + signW, y0 = opts.y == null ? 6 : opts.y;
    var sub = o === '-';
    /* rows: a small row above (carries for + and x; the extra ten for -), and for - the "+1" row under the second number */
    var topY = y0 + csz + 6 + size, botY = topY + size + 12, subCarryY = botY + csz + 4,
      lineY = (sub ? subCarryY : botY) + 14, resY = lineY + size + 8, bottom = resY + 10;
    function cx(col) { return x0 + (n - 1 - col) * cell + cell / 2; }
    var s = '<g class="column-calc" data-op="' + o + '">';
    if (opts.bands !== false) for (var c = 0; c < n; c++) {
      var P = PLACES[c];
      s += '<rect class="band" data-col="' + c + '" x="' + (cx(c) - cell / 2 + 2) + '" y="' + y0 + '" width="' + (cell - 4) + '" height="' + (bottom - y0) +
        '" rx="10" fill="' + P.fill + '"' + (opts.hi === c ? ' stroke="' + HI + '" stroke-width="5"' : '') + '/>';
    }
    digitsOf(a).forEach(function (d, i) { s += txt(cx(i), topY, d, size, INK, 'dg-top'); });
    digitsOf(b).forEach(function (d, i) { s += txt(cx(i + shift), botY, d, size, INK, 'dg-bot'); });
    s += txt(left + signW / 2, (topY + botY) / 2 - size * 0.15, SIGN[o], size, INK, 'sign');
    s += '<path d="M' + (left + 4) + ',' + lineY + ' H' + (x0 + n * cell - 2) + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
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
          s += txt(cx(k) - size * 0.22, y0 + csz, '1', csz, RED, 'ten');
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
    var size = opts.size || 36, csz = Math.max(22, Math.round(size * 0.62)), sub = opOf(op) === '-';
    return csz + 6 + size + size + 12 + (sub ? csz + 4 : 0) + 14 + size + 8 + 10;
  }

  /** Division written the Vietnamese way, as an SVG string.
   *  opts: x (left edge of the dividend, 40), y (top, 6), cell (40), size (36), upto (steps shown; default all), hi (step to mark),
   *        rows (shorten the vertical bar to this many rows), wrongQ (a quotient to show instead, e.g. 64 for the "forgot the 0" mistake; remainders are then hidden). */
  function divSvg(a, d, opts) {
    opts = opts || {};
    var calc = divSteps(a, d), steps = calc.steps, cell = opts.cell || 40, size = opts.size || 36, rowH = size + 10;
    var upto = opts.upto == null ? steps.length : opts.upto, sa = String(a), n = sa.length;
    var x0 = opts.x == null ? 40 : opts.x, y0 = opts.y == null ? 6 : opts.y, xv = x0 + n * cell + 10, rows = steps.length + 1;
    var qx = xv + 18, hi = opts.hi;
    function cx(i) { return x0 + i * cell + cell / 2; }
    function base(r) { return y0 + size + r * rowH; }
    var s = '<g class="div-calc">';
    if (hi != null && hi < upto) {   /* ring the number being divided in this step */
      var st = steps[hi], from = hi === 0 ? 0 : st.end - st.line.text.length + 1, r0 = hi === 0 ? 0 : hi;
      s += '<rect class="hi" x="' + (cx(from) - cell / 2 + 2) + '" y="' + (base(r0) - size + 2) + '" width="' + ((st.end - from + 1) * cell - 4) + '" height="' + (size + 8) +
        '" rx="10" fill="#fef9c3" stroke="' + HI + '" stroke-width="4"/>';
    }
    sa.split('').forEach(function (ch, i) { s += txt(cx(i), base(0), ch, size, INK, 'dg-a'); });
    s += '<path d="M' + xv + ',' + (y0 + 2) + ' V' + (base((opts.rows || rows) - 1) + 10) + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    s += txt(qx, base(0), d, size, INK, 'dg-d', 'start');
    var qlen = opts.wrongQ != null ? String(opts.wrongQ).length : String(calc.quotient).length;
    s += '<path d="M' + xv + ',' + (base(0) + 12) + ' H' + (qx + Math.max(2, qlen) * cell * 0.62 + 16) + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    var qw = size * 0.62;   // digits of the quotient sit next to each other, like handwriting
    if (opts.wrongQ != null) {
      String(opts.wrongQ).split('').forEach(function (ch, i) { s += txt(qx + i * qw, base(1), ch, size, RED, 'dg-q', 'start'); });
      return s + '</g>';
    }
    for (var k = 0; k < Math.min(upto, steps.length); k++) {
      var t = steps[k];
      s += txt(qx + k * qw, base(1), t.q, size, '#7e22ce', 'dg-q', 'start');
      if (t.line) t.line.text.split('').forEach(function (ch, i, arr) { s += txt(cx(t.end - arr.length + 1 + i), base(k), ch, size, INK, 'dg-line'); });
      if (k === steps.length - 1) s += txt(cx(calc.remLine.end), base(k + 1), calc.remLine.text, size, calc.remainder ? RED : INK, 'dg-rem');
    }
    return s + '</g>';
  }
  function divHeight(a, d, opts) {
    opts = opts || {};
    var size = opts.size || 36;
    return size + divSteps(a, d).steps.length * (size + 10) + 16;
  }

  /* examples offered by the widget (each one shows something: a carry, a borrow, a 0 in the quotient, a remainder) */
  var EXAMPLES = {
    '+': [[2456, 1372], [3647, 1285], [4768, 2357], [2345, 52]],
    '-': [[7352, 2816], [6243, 2518], [5000, 1234]],
    'x': [[1427, 3], [1425, 4], [2106, 4]],
    ':': [[2416, 4], [1250, 4], [3627, 3], [6369, 3]]
  };

  /** Is the pair allowed in the widget (grade 3: everything stays within 10 000)? null when fine, else the reason { vi, en }. */
  function invalid(op, a, b) {
    var o = opOf(op);
    if (o === '+' && a + b > MAX) return { vi: 'Tổng lớn hơn 10 000. Con bớt một số đi nhé.', en: 'The sum is more than 10 000. Make a number smaller.' };
    if (o === '-' && b > a) return { vi: 'Số trừ đang lớn hơn số bị trừ. Con đổi lại số khác.', en: 'The number taken away is bigger. Change it.' };
    if (o === ':' && !b) return { vi: 'Không chia được cho 0. Con chọn số chia khác nhé.', en: 'You cannot divide by 0. Pick another divisor.' };
    if (o === 'x' && a * b > MAX) return { vi: 'Tích lớn hơn 10 000. Con chọn số nhỏ hơn.', en: 'The product is more than 10 000. Use a smaller number.' };
    return null;
  }

  var model = { MAX: MAX, PLACES: PLACES, EXAMPLES: EXAMPLES, fmt: fmt, digitsOf: digitsOf,
    addSteps: addSteps, subSteps: subSteps, mulSteps: mulSteps, divSteps: divSteps, stepsFor: stepsFor,
    check: check, inverse: inverse, invalid: invalid,
    columnSvg: columnSvg, columnHeight: columnHeight, divSvg: divSvg, divHeight: divHeight };

  /* ---------- the widget ---------- */
  function columnCalc(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    KL.ui.addStyle('m3-ops-10000', '.oc-lab .wk-btn.oc-big{min-height:48px;font-size:1rem;padding:.4rem 1rem}' +
      '.oc-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;align-items:flex-end;margin-top:.6rem}' +
      '.oc-num{display:flex;gap:.3rem;align-items:center}.oc-wheel{display:flex;flex-direction:column;align-items:center;gap:.15rem}' +
      '.oc-wheel button{min-width:44px;min-height:40px;border:2px solid var(--line);background:#fff;border-radius:10px;font-weight:800;font-size:1rem;cursor:pointer}' +
      '.oc-dg{min-width:44px;text-align:center;font-size:1.6rem;font-weight:800;border-radius:10px;padding:.1rem 0}' +
      '.oc-sign{font-size:1.6rem;font-weight:800;padding:0 .3rem}.oc-svg{max-width:440px;margin:0 auto;display:block}');
    var st = { op: '+', a: 2456, b: 1372, k: 0, checked: false };
    var wrap = h('div.oc-lab');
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
    /* a number made of digit wheels (thousands, hundreds, tens, ones): ▲ / ▼ change one digit, 9 wraps to 0 */
    function wheels(role, get, set) {
      var box = h('div.oc-num', { 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        [3, 2, 1, 0].forEach(function (p) {
          var P = PLACES[p], pw = Math.pow(10, p), dg = Math.floor(get() / pw) % 10;
          function bump(delta) { var v = get(), cur = Math.floor(v / pw) % 10, nd = (cur + delta + 10) % 10; set(v + (nd - cur) * pw); draw(); }
          box.appendChild(h('div.oc-wheel', null, [
            h('button', { type: 'button', 'data-role': role + '-up-' + p, 'aria-label': KL.i18n.plain({ vi: 'Tăng ' + P.vi, en: 'Up: ' + P.en }), onclick: function () { bump(1); } }, '▲'),
            h('div.oc-dg', { style: 'background:' + P.fill + ';color:' + P.ink, 'data-role': role + '-dg-' + p }, String(dg)),
            h('button', { type: 'button', 'data-role': role + '-down-' + p, 'aria-label': KL.i18n.plain({ vi: 'Giảm ' + P.vi, en: 'Down: ' + P.en }), onclick: function () { bump(-1); } }, '▼')
          ]));
        });
      }
      draw();
      return { node: box, draw: draw };
    }

    var OPS = [
      { value: '+', label: { vi: 'Cộng +', en: 'Add +' } }, { value: '-', label: { vi: 'Trừ −', en: 'Subtract −' } },
      { value: 'x', label: { vi: 'Nhân ×', en: 'Multiply ×' } }, { value: ':', label: { vi: 'Chia :', en: 'Divide ÷' } }
    ];
    var opSeg = seg({ vi: 'Phép tính', en: 'Operation' }, 'op', function () { return OPS; }, function () { return st.op; }, function (v) {
      st.op = v; st.a = EXAMPLES[v][0][0]; st.b = EXAMPLES[v][0][1]; fresh();
    });
    function exLabel(op, p) { var o = op === 'x' ? ' × ' : op === '-' ? ' − ' : ' ' + op + ' '; return { vi: fmt(p[0]) + o + fmt(p[1]), en: fmt(p[0]) + (op === ':' ? ' ÷ ' : o) + fmt(p[1]) }; }
    var exSeg = seg({ vi: 'Ví dụ', en: 'Examples' }, 'example', function () {
      return EXAMPLES[st.op].map(function (p, i) { return { value: i, label: exLabel(st.op, p) }; });
    }, function () { var e = EXAMPLES[st.op]; for (var i = 0; i < e.length; i++) if (e[i][0] === st.a && e[i][1] === st.b) return i; return -1; },
    function (i) { st.a = EXAMPLES[st.op][i][0]; st.b = EXAMPLES[st.op][i][1]; fresh(); });
    wrap.appendChild(h('div.wk-controls', null, [opSeg.node, exSeg.node]));

    var aWheels = wheels('a', function () { return st.a; }, function (v) { st.a = v; changed(); });
    var bWheels = wheels('b', function () { return st.b; }, function (v) { st.b = v; changed(); });
    var digits = [2, 3, 4, 5, 6, 7, 8, 9].map(function (d) { return { value: d, label: String(d) }; });
    var dSeg = seg({ vi: 'Số có một chữ số', en: 'One-digit number' }, 'digit', function () { return digits; }, function () { return st.b; }, function (v) { st.b = v; changed(); });
    var signBox = h('div.oc-sign', { 'data-role': 'sign' });
    var numRow = h('div.oc-row');
    wrap.appendChild(numRow);

    var svgBox = h('div', { 'data-role': 'calc' });
    wrap.appendChild(svgBox);
    var stepBtn = h('button.wk-btn.oc-big', { type: 'button', 'data-role': 'step', onclick: function () { go(1); } }, bi({ vi: 'Bước tiếp', en: 'Next step' }));
    var allBtn = h('button.wk-btn.oc-big', { type: 'button', 'data-role': 'all', onclick: function () { go(99); } }, bi({ vi: 'Hiện hết', en: 'Show all' }));
    var resetBtn = h('button.wk-btn.oc-big', { type: 'button', 'data-role': 'reset', onclick: function () { st.k = 0; st.checked = false; draw(); } }, bi({ vi: 'Làm lại', en: 'Start again' }));
    var checkBtn = h('button.wk-btn.oc-big', { type: 'button', 'data-role': 'check', onclick: function () { st.checked = true; ctx.done('check'); draw(); } }, bi({ vi: 'Thử lại', en: 'Check it' }));
    wrap.appendChild(h('div.oc-row', null, [stepBtn, allBtn, resetBtn, checkBtn]));
    var out = h('div.wk-readout', { 'data-role': 'out' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(out);
    wrap.appendChild(msg);

    function layoutNumbers() {
      KL.ui.clear(numRow);
      var two = st.op === '+' || st.op === '-';
      signBox.textContent = st.op === 'x' ? '×' : st.op === '-' ? '−' : st.op === ':' ? ':' : '+';
      numRow.appendChild(h('div.wk-group', null, [bi({ vi: 'Số thứ nhất', en: 'First number' }, 'span', 'wk-label'), aWheels.node]));
      numRow.appendChild(signBox);
      if (two) numRow.appendChild(h('div.wk-group', null, [bi({ vi: 'Số thứ hai', en: 'Second number' }, 'span', 'wk-label'), bWheels.node]));
      else numRow.appendChild(dSeg.node);
      aWheels.draw(); bWheels.draw(); dSeg.draw(); exSeg.draw();
    }
    function fresh() { st.k = 0; st.checked = false; if ((st.op === 'x' || st.op === ':') && !(st.b >= 2 && st.b <= 9)) st.b = 2; layoutNumbers(); draw(); }
    function changed() { st.k = 0; st.checked = false; exSeg.draw(); dSeg.draw(); draw(); }
    function go(n) {
      if (invalid(st.op, st.a, st.b)) return;
      var calc = stepsFor(st.op, st.a, st.b);
      st.k = Math.min(calc.steps.length, st.k + n);
      draw();
      if (st.k === calc.steps.length) {
        if (st.op === '+' && calc.steps.some(function (s) { return s.carryOut; })) ctx.done('add');
        if (st.op === '-' && calc.steps.some(function (s) { return s.borrow; })) ctx.done('sub');
        if (st.op === 'x' && calc.steps.some(function (s) { return s.carryOut; })) ctx.done('mul');
        if (st.op === ':' && calc.steps.some(function (s, i) { return i > 0 && s.q === 0; })) ctx.done('div');
      }
    }
    function eqText(calc, done) {
      var o = st.op === 'x' ? ' × ' : st.op === '-' ? ' − ' : st.op === '+' ? ' + ' : null;
      if (o) return { vi: fmt(st.a) + o + fmt(st.b) + ' = ' + (done ? fmt(calc.result) : '?'), en: fmt(st.a) + o + fmt(st.b) + ' = ' + (done ? fmt(calc.result) : '?') };
      var r = done ? fmt(calc.quotient) + (calc.remainder ? ' (dư ' + calc.remainder + ')' : '') : '?';
      var re = done ? fmt(calc.quotient) + (calc.remainder ? ' remainder ' + calc.remainder : '') : '?';
      return { vi: fmt(st.a) + ' : ' + st.b + ' = ' + r, en: fmt(st.a) + ' ÷ ' + st.b + ' = ' + re };
    }

    function draw() {
      KL.ui.clear(svgBox); KL.ui.clear(out); KL.ui.clear(msg);
      var bad = invalid(st.op, st.a, st.b);
      [stepBtn, allBtn, resetBtn, checkBtn].forEach(function (b) { b.disabled = false; });
      if (bad) {
        [stepBtn, allBtn, resetBtn, checkBtn].forEach(function (b) { b.disabled = true; });
        msg.appendChild(bi(bad));
        return;
      }
      var calc = stepsFor(st.op, st.a, st.b), n = calc.steps.length, done = st.k >= n, markup, H;
      if (st.op === ':') {
        H = divHeight(st.a, st.b) + 10;
        var x0 = 200 - (String(st.a).length * 40 + 10 + 18 + Math.max(2, String(calc.quotient).length) * 24) / 2;
        markup = divSvg(st.a, st.b, { x: Math.round(x0), y: 8, upto: st.k, hi: st.k > 0 && !done ? st.k - 1 : null });
      } else {
        H = columnHeight(st.op) + 16;
        markup = columnSvg(st.op, st.a, st.b, { y: 8, upto: st.k, hi: st.k > 0 && !done ? st.k - 1 : null });
      }
      var svg = S.create(400, H, { class: 'oc-svg', alt: { vi: 'Phép tính đặt theo cột', en: 'The calculation written in columns' } });
      svg.innerHTML = '<rect width="400" height="' + H + '" rx="16" fill="#f8fafc"/>' + markup;
      svgBox.appendChild(svg);
      out.appendChild(bi(eqText(calc, done), 'span', 'wk-value'));
      stepBtn.disabled = done; allBtn.disabled = done; checkBtn.disabled = !done; resetBtn.disabled = st.k === 0;
      var m;
      if (st.k === 0) m = st.op === ':' ? { vi: 'Chia từ trái sang phải. Bấm “Bước tiếp”.', en: 'Divide from left to right. Press “Next step”.' }
        : { vi: 'Tính từ phải sang trái, bắt đầu ở hàng đơn vị. Bấm “Bước tiếp”.', en: 'Work from right to left, starting with the ones. Press “Next step”.' };
      else {
        var s = calc.steps[st.k - 1];
        if (st.op === ':') m = { vi: 'Lần chia ' + st.k + ': ' + s.say.vi, en: 'Step ' + st.k + ': ' + s.say.en };
        else { var P = PLACES[s.col]; m = { vi: P.vi.charAt(0).toUpperCase() + P.vi.slice(1) + ': ' + s.say.vi, en: P.en.charAt(0).toUpperCase() + P.en.slice(1) + ': ' + s.say.en }; }
      }
      msg.appendChild(bi(m));
      if (done && st.checked) {
        var inv = inverse(st.op, st.a, st.b, calc.result), ok = check(st.op, st.a, st.b, calc.result);
        var first = st.op === '+' ? { vi: 'được số hạng thứ nhất', en: 'gives the first number back' } : st.op === '-' ? { vi: 'được số bị trừ', en: 'gives the starting number back' }
          : st.op === 'x' ? { vi: 'được thừa số thứ nhất', en: 'gives the first number back' } : { vi: 'được số bị chia', en: 'gives the number we divided back' };
        msg.appendChild(bi({ vi: 'Thử lại: ' + inv.vi + (ok ? ', ' + first.vi + '. Đúng rồi!' : '.'), en: 'Check: ' + inv.en + (ok ? ', ' + first.en + '. Correct!' : '.') }, 'div'));
      }
    }

    layoutNumbers();
    draw();
    return { destroy: function () {} };
  }
  columnCalc.model = model;

  KL.registerWidget('m3-ops-10000/column-calc', columnCalc);
})(typeof window !== 'undefined' ? window : globalThis);
