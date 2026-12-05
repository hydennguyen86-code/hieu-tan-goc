/* [Opus] m6-divisibility widgets: "row-lab" = two views.
 *  1. "Xếp hàng đều" (rows): n candies are put into a chosen number of equal rows; the picture shows the full rows and the
 *     candies left over. No candy left means n ⋮ rows (rows is a divisor of n, n is a multiple of rows). A strip of chips
 *     1..n remembers every number of rows tried, so the child builds Ư(n) by hand (or presses "try every number").
 *  2. "Dấu hiệu" (rules): the child types a number; the picture shows its digits, the last digit picked out (tests for 2
 *     and 5), the digit sum (tests for 3 and 9) and four badges ⋮ 2, ⋮ 5, ⋮ 3, ⋮ 9.
 * Notation as SGK Toán 6 (Kết nối tri thức): a ⋮ b (a chia hết cho b), a ⋮̸ b, Ư(a), B(a); sets written {1; 2; 3} in Vietnamese.
 * Pure model: KL.widgets['m6-divisibility/row-lab'].model (no DOM).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var DIV = '⋮', NDIV = '⋮̸';
  var MAX_N = 40, MAX_DIGITS = 9;

  function isNat(n) { return typeof n === 'number' && isFinite(n) && n >= 0 && Math.floor(n) === n; }
  function need(n, what) { if (!isNat(n)) throw new Error('m6-divisibility: ' + what + ' must be a natural number: ' + n); }

  var model = {
    MAX_N: MAX_N,
    MAX_DIGITS: MAX_DIGITS,
    DIV: DIV,
    NDIV: NDIV,
    /** b is a divisor of a, i.e. a ⋮ b: there is a natural k with a = k · b. b must not be 0 (SGK: b ≠ 0), so divides(0, a) is false. */
    divides: function (b, a) {
      need(a, 'a'); need(b, 'b');
      return b !== 0 && a % b === 0;
    },
    /** Ư(n) for n ≥ 1, smallest first: divide n by 1, 2, …, n and keep the ones with no remainder. Ư(0) is endless: null. */
    divisors: function (n) {
      need(n, 'n');
      if (n === 0) return null;
      var out = [];
      for (var d = 1; d <= n; d++) if (n % d === 0) out.push(d);
      return out;
    },
    /** Divisors as pairs [d, n / d] with d ≤ n / d: 12 -> [[1,12],[2,6],[3,4]] (the ways to lay n candies in a rectangle). */
    pairs: function (n) {
      need(n, 'n');
      var out = [];
      for (var d = 1; d * d <= n; d++) if (n % d === 0) out.push([d, n / d]);
      return out;
    },
    /** Multiples of n from 0 up to and INCLUDING max: n · 0, n · 1, n · 2, … ≤ max. multiples(4, 40) = [0, 4, 8, …, 40].
     *  0 is a multiple of every n ≠ 0 (0 = n · 0), as in SGK (B(6) = {0; 6; 12; …}). n = 0 gives [0]. */
    multiples: function (n, max) {
      need(n, 'n'); need(max, 'max');
      if (n === 0) return [0];
      var out = [];
      for (var k = 0; k * n <= max; k++) out.push(k * n);
      return out;
    },
    lastDigit: function (n) { need(n, 'n'); return n % 10; },
    digits: function (n) { need(n, 'n'); return String(n).split('').map(Number); },
    /** Sum of the digits: digitSum(234) = 9. */
    digitSum: function (n) { return model.digits(n).reduce(function (s, d) { return s + d; }, 0); },
    /** The four SGK tests. by2/by5 read the last digit, by3/by9 the digit sum (and they always agree with n % m). */
    test: function (n) {
      var last = model.lastDigit(n), sum = model.digitSum(n);
      return {
        last: last, sum: sum,
        by2: last % 2 === 0,
        by5: last === 0 || last === 5,
        by3: sum % 3 === 0,
        by9: sum % 9 === 0
      };
    },
    /** n candies in `rows` equal rows: cols in each row, rest left over (rest < rows). n = rows · cols + rest. */
    arrange: function (n, rows) {
      need(n, 'n'); need(rows, 'rows');
      if (rows === 0) throw new Error('m6-divisibility: rows must be at least 1');
      return { rows: rows, cols: Math.floor(n / rows), rest: n % rows, exact: n % rows === 0 };
    },
    /** What the two properties of a sum say about (t1 + t2 + …) ⋮ m without adding:
     *  'yes' (Tính chất 1: every term ⋮ m), 'no' (Tính chất 2: exactly one term is not ⋮ m), 'unknown' (two or more terms
     *  are not ⋮ m: the properties say nothing, you must work it out). actual = the true answer, for checking. */
    sumRule: function (terms, m) {
      need(m, 'm');
      if (m === 0) throw new Error('m6-divisibility: m must not be 0');
      var notCount = terms.filter(function (t) { need(t, 'term'); return t % m !== 0; }).length;
      var total = terms.reduce(function (s, t) { return s + t; }, 0);
      return { notCount: notCount, verdict: notCount === 0 ? 'yes' : notCount === 1 ? 'no' : 'unknown', total: total, actual: total % m === 0 };
    },
    /** Group thousands with a space like SGK: 4302 -> "4 302", 12345 -> "12 345". */
    fmt: function (n) {
      var s = String(n), out = '';
      while (s.length > 3) { out = ' ' + s.slice(-3) + out; s = s.slice(0, -3); }
      return s + out;
    },
    /** A set in SGK style: vi "{1; 2; 3}", en "{1, 2, 3}". */
    setText: function (list, lang) { return '{' + list.map(model.fmt).join(lang === 'en' ? ', ' : '; ') + '}'; },
    /** Read what the child typed: digits with optional spaces or dots between groups ("4 302", "4.302"). null if not a number. */
    parse: function (str) {
      var s = String(str == null ? '' : str).replace(/[\s  .]/g, '');
      if (!/^\d+$/.test(s)) return null;
      s = s.replace(/^0+(?=\d)/, '');
      if (s.length > MAX_DIGITS) return null;
      return Number(s);
    }
  };

  /* ---------- the widget ---------- */
  var PINK = '#f472b6', PINK_D = '#9d174d', RED = '#dc2626', GREEN = '#15803d', INK = '#1e293b', MUTED = '#64748b', ORANGE = '#ea580c';

  function rowLab(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    var st = { view: 'rows', n: 12, rows: 3, tried: {}, num: 234, input: '234' };
    KL.ui.addStyle('m6-divisibility', '.dv6-lab .wk-btn{min-height:48px;font-size:1rem;padding:.4rem .9rem}.dv6-pane[hidden]{display:none}' +
      '.dv6-row{display:flex;flex-wrap:wrap;gap:.5rem .8rem;align-items:flex-end;margin-top:.6rem}' +
      '.dv6-chips{display:flex;flex-wrap:wrap;gap:.3rem;margin-top:.5rem}.dv6-chip{min-width:2.2rem;text-align:center;border-radius:10px;padding:.2rem .35rem;font-weight:800;border:2px solid #cbd5e1;background:#fff;color:#94a3b8}' +
      '.dv6-chip.yes{background:#dcfce7;border-color:#15803d;color:#14532d}.dv6-chip.no{background:#f1f5f9;color:#64748b;text-decoration:line-through}.dv6-chip.now{outline:3px solid #7c3aed}' +
      '.dv6-big{font-size:1.25rem;font-weight:900}.dv6-in{font-size:1.4rem;font-weight:800;width:12rem;max-width:100%;padding:.35rem .6rem;border:2px solid #94a3b8;border-radius:12px}');
    var wrap = h('div.dv6-lab');
    host.appendChild(wrap);

    function seg(role, opts, get, set) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      box.redraw = function () {
        KL.ui.clear(box);
        opts().forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'data-value': String(o.value), 'aria-pressed': get() === o.value ? 'true' : 'false',
            onclick: function () { set(o.value); draw(); } }, typeof o.label === 'string' ? h('span', { text: o.label }) : bi(o.label)));
        });
      };
      return box;
    }
    function btn(role, label, fn) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: fn }, bi(label)); }

    var viewSeg = seg('view', function () {
      return [{ value: 'rows', label: { vi: 'Xếp hàng đều', en: 'Equal rows' } }, { value: 'rules', label: { vi: 'Dấu hiệu chia hết', en: 'Divisibility rules' } }];
    }, function () { return st.view; }, function (v) { st.view = v; });
    wrap.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Chế độ', en: 'Mode' }, 'span', 'wk-label'), viewSeg])]));

    /* ===== view 1: equal rows ===== */
    var rowsPane = h('div.dv6-pane');
    var rowsSvg = S.create(640, 360, { alt: { vi: 'Kẹo xếp thành các hàng bằng nhau, kẹo dư nằm trong ô đỏ', en: 'Candies in equal rows, leftover candies in the red box' } });
    var rowsOut = h('div.wk-readout', { 'data-role': 'rows-out' });
    var chips = h('div.dv6-chips', { 'data-role': 'chips' });
    var setOut = h('div.wk-value', { 'data-role': 'set' });
    var rowsMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'rows-msg' });
    var nSeg = seg('n', function () { return [7, 12, 15, 18, 24, 36].map(function (v) { return { value: v, label: String(v) }; }); },
      function () { return st.n; }, function (v) { setN(v); });
    function setN(v) {
      v = Math.max(1, Math.min(MAX_N, v));
      if (v !== st.n) st.tried = {};
      st.n = v; st.rows = Math.min(st.rows, v);
    }
    function setRows(v) { st.rows = Math.max(1, Math.min(st.n, v)); st.tried[st.rows] = true; }
    rowsPane.appendChild(rowsSvg);
    rowsPane.appendChild(h('div.dv6-row', null, [
      h('div.wk-group', null, [bi({ vi: 'Số kẹo', en: 'Candies' }, 'span', 'wk-label'), nSeg]),
      h('div.wk-group', null, [h('span.wk-label', null, ' '), h('div.wk-seg', null, [
        btn('n-minus', { vi: '−1 kẹo', en: '−1 candy' }, function () { setN(st.n - 1); draw(); }),
        btn('n-plus', { vi: '+1 kẹo', en: '+1 candy' }, function () { setN(st.n + 1); draw(); })])])
    ]));
    rowsPane.appendChild(h('div.dv6-row', null, [
      h('div.wk-group', null, [bi({ vi: 'Số hàng', en: 'Rows' }, 'span', 'wk-label'), h('div.wk-seg', null, [
        btn('rows-minus', { vi: '−1 hàng', en: '−1 row' }, function () { setRows(st.rows - 1); draw(); }),
        btn('rows-plus', { vi: '+1 hàng', en: '+1 row' }, function () { setRows(st.rows + 1); draw(); })])]),
      h('div.wk-group', null, [h('span.wk-label', null, ' '),
        btn('try-all', { vi: 'Thử hết số hàng', en: 'Try every number of rows' }, function () {
          for (var r = 1; r <= st.n; r++) st.tried[r] = true;
          draw();
        })])
    ]));
    rowsPane.appendChild(rowsOut);
    rowsPane.appendChild(h('div', null, [bi({ vi: 'Số hàng đã thử (xanh: xếp đều, gạch: còn dư)', en: 'Rows tried (green: equal rows, crossed: some left over)' }, 'span', 'wk-label'), chips]));
    rowsPane.appendChild(h('div.wk-readout', null, [setOut]));
    rowsPane.appendChild(rowsMsg);

    function candy(x, y, r, left) {
      return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="' + (left ? '#fecaca' : PINK) + '" stroke="' + (left ? RED : PINK_D) + '" stroke-width="2.5"/>';
    }
    function drawRows() {
      var n = st.n, a = model.arrange(n, st.rows), i, j, s = '';
      st.tried[st.rows] = true;
      /* full rows in the area x 20..430, y 16..344 */
      var W = 410, H = 328, cell = Math.min(64, W / Math.max(a.cols, 1), H / a.rows), r = Math.max(3, cell * 0.38);
      var gw = a.cols * cell, gh = a.rows * cell, x0 = 20 + (W - gw) / 2, y0 = 16 + (H - gh) / 2;
      if (a.cols > 0) {
        s += '<rect x="' + (x0 - 8).toFixed(1) + '" y="' + (y0 - 8).toFixed(1) + '" width="' + (gw + 16).toFixed(1) + '" height="' + (gh + 16).toFixed(1) + '" rx="12" fill="#fdf2f8" stroke="' + PINK_D + '" stroke-width="3"/>';
        for (i = 0; i < a.rows; i++) for (j = 0; j < a.cols; j++) s += candy(x0 + j * cell + cell / 2, y0 + i * cell + cell / 2, r, false);
      } else {
        s += '<text x="225" y="190" text-anchor="middle" font-size="28" font-weight="800" fill="' + MUTED + '">0</text>';
      }
      /* leftover box on the right */
      s += '<rect x="450" y="16" width="174" height="328" rx="16" fill="' + (a.rest ? '#fff1f2' : '#f0fdf4') + '" stroke="' + (a.rest ? RED : GREEN) + '" stroke-width="3" stroke-dasharray="9 6"/>';
      s += '<text x="537" y="62" text-anchor="middle" font-size="30" font-weight="900" fill="' + (a.rest ? RED : GREEN) + '">' + (a.rest ? '+' + a.rest : '0') + '</text>';
      for (i = 0; i < a.rest; i++) s += candy(478 + (i % 4) * 39, 106 + Math.floor(i / 4) * 39, 14, true);
      if (!a.rest) s += '<path d="M500,190 l26,28 l48,-60" fill="none" stroke="' + GREEN + '" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>';
      rowsSvg.innerHTML = s;

      KL.ui.clear(rowsOut);
      var eq = n + ' = ' + a.cols + ' · ' + a.rows + (a.rest ? ' + ' + a.rest : '');
      rowsOut.appendChild(bi({ vi: a.rows + ' hàng, mỗi hàng ' + a.cols + ' kẹo, dư ' + a.rest, en: a.rows + ' rows, ' + a.cols + ' in each, ' + a.rest + ' left over' }, 'span', 'wk-value'));
      rowsOut.appendChild(h('span.wk-value.dv6-big', { 'data-role': 'eq', text: eq }));
      rowsOut.appendChild(h('span.wk-value.dv6-big', { 'data-role': 'sign', text: n + ' ' + (a.exact ? DIV : NDIV) + ' ' + a.rows }));

      KL.ui.clear(chips);
      for (var d = 1; d <= n; d++) {
        var tried = !!st.tried[d], yes = n % d === 0;
        chips.appendChild(h('span.dv6-chip' + (tried ? (yes ? '.yes' : '.no') : '') + (d === st.rows ? '.now' : ''), { text: String(d), 'data-d': String(d) }));
      }
      var divs = model.divisors(n), found = divs.filter(function (d) { return st.tried[d]; }), all = true;
      for (var k = 1; k <= n; k++) if (!st.tried[k]) all = false;
      KL.ui.clear(setOut).appendChild(bi(all
        ? { vi: 'Ư(' + n + ') = ' + model.setText(divs, 'vi'), en: 'Divisors of ' + n + ': ' + model.setText(divs, 'en') }
        : { vi: 'Ước của ' + n + ' đã tìm được: ' + (found.length ? found.join('; ') : 'chưa có'), en: 'Divisors of ' + n + ' found so far: ' + (found.length ? found.join(', ') : 'none yet') }));

      var msg;
      if (a.exact) msg = { vi: 'Xếp đều, không dư. ' + n + ' = ' + a.cols + ' · ' + a.rows + ' nên ' + n + ' ' + DIV + ' ' + a.rows + ': ' + a.rows + ' là ước của ' + n + ', ' + n + ' là bội của ' + a.rows + '.',
        en: 'Equal rows, nothing left. ' + n + ' = ' + a.cols + ' · ' + a.rows + ', so ' + n + ' is divisible by ' + a.rows + ': ' + a.rows + ' is a divisor of ' + n + ' and ' + n + ' is a multiple of ' + a.rows + '.' };
      else msg = { vi: 'Còn dư ' + a.rest + ' viên, chưa đủ thêm một cột. ' + n + ' không chia hết cho ' + a.rows + ', nên ' + a.rows + ' không phải là ước của ' + n + '.',
        en: a.rest + ' left over, not enough for one more column. ' + n + ' is not divisible by ' + a.rows + ', so ' + a.rows + ' is not a divisor of ' + n + '.' };
      if (all) msg = { vi: msg.vi + ' Con đã thử hết: ' + n + ' có ' + divs.length + ' ước' + (n > 1 ? ', trong đó có 1 và chính số ' + n + '.' : '.'),
        en: msg.en + ' You tried them all: ' + n + ' has ' + divs.length + ' divisor' + (divs.length > 1 ? 's' : '') + (n > 1 ? ', always including 1 and ' + n + ' itself.' : '.') };
      KL.ui.clear(rowsMsg).appendChild(bi(msg));
      if (a.rest > 0) ctx.done('rest');
      if (n === 12 && all) ctx.done('all12');
    }

    /* ===== view 2: divisibility rules ===== */
    var rulesPane = h('div.dv6-pane');
    var rulesSvg = S.create(640, 360, { alt: { vi: 'Các chữ số của số, chữ số tận cùng tô cam, tổng các chữ số và bốn dấu hiệu chia hết cho 2, 5, 3, 9', en: 'The digits of the number, the last digit in orange, the digit sum and the four tests for 2, 5, 3 and 9' } });
    var input = h('input.dv6-in', { type: 'text', inputmode: 'numeric', 'data-role': 'num', value: st.input, 'aria-label': 'number' });
    var rulesOut = h('div.wk-readout', { 'data-role': 'rules-out' });
    var rulesMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'rules-msg' });
    var bad = false;
    function check() {
      st.input = input.value;
      var v = model.parse(input.value);
      bad = v === null;
      if (!bad) st.num = v;
      draw();
    }
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
    var preset = seg('preset', function () { return [234, 4302, 7290, 1115, 98].map(function (v) { return { value: v, label: model.fmt(v) }; }); },
      function () { return st.num; }, function (v) { st.num = v; st.input = model.fmt(v); input.value = st.input; bad = false; });
    rulesPane.appendChild(rulesSvg);
    rulesPane.appendChild(h('div.dv6-row', null, [
      h('div.wk-group', null, [bi({ vi: 'Nhập một số (tối đa 9 chữ số)', en: 'Type a number (up to 9 digits)' }, 'span', 'wk-label'), input]),
      btn('check', { vi: 'Kiểm tra', en: 'Check' }, check),
      btn('random', { vi: 'Số ngẫu nhiên', en: 'Random number' }, function () {
        var len = 2 + Math.floor(Math.random() * 4), v = 1 + Math.floor(Math.random() * 9);
        for (var i = 1; i < len; i++) v = v * 10 + Math.floor(Math.random() * 10);
        st.num = v; st.input = model.fmt(v); input.value = st.input; bad = false; draw();
      })
    ]));
    rulesPane.appendChild(h('div.dv6-row', null, [h('div.wk-group', null, [bi({ vi: 'Hoặc chọn', en: 'Or pick' }, 'span', 'wk-label'), preset])]));
    rulesPane.appendChild(rulesOut);
    rulesPane.appendChild(rulesMsg);

    function badge(x, label, ok) {
      return '<rect x="' + (x - 62) + '" y="256" width="124" height="80" rx="16" fill="' + (ok ? '#dcfce7' : '#fee2e2') + '" stroke="' + (ok ? GREEN : RED) + '" stroke-width="3"/>' +
        '<text x="' + x + '" y="309" text-anchor="middle" font-size="34" font-weight="900" fill="' + (ok ? GREEN : RED) + '">' + (ok ? DIV : NDIV) + ' ' + label + '</text>';
    }
    function drawRules() {
      if (bad) {
        rulesSvg.innerHTML = '<text x="320" y="190" text-anchor="middle" font-size="30" font-weight="800" fill="' + RED + '">?</text>';
        KL.ui.clear(rulesOut);
        KL.ui.clear(rulesMsg).appendChild(bi({ vi: 'Con chỉ gõ chữ số thôi nhé (tối đa 9 chữ số), ví dụ 4 302.', en: 'Type digits only (up to 9), for example 4 302.' }));
        return;
      }
      var n = st.num, d = model.digits(n), t = model.test(n), L = d.length, tile = Math.min(62, 560 / L), x0 = 320 - L * tile / 2, s = '';
      d.forEach(function (dg, i) {
        var last = i === L - 1, x = x0 + i * tile;
        s += '<rect x="' + (x + 3).toFixed(1) + '" y="18" width="' + (tile - 6).toFixed(1) + '" height="70" rx="10" fill="' + (last ? '#ffedd5' : '#ede9fe') + '" stroke="' + (last ? ORANGE : '#7c3aed') + '" stroke-width="' + (last ? 4 : 2.5) + '"/>' +
          '<text x="' + (x + tile / 2).toFixed(1) + '" y="66" text-anchor="middle" font-size="40" font-weight="900" fill="' + INK + '">' + dg + '</text>';
      });
      s += S.t(Math.min(560, x0 + (L - 0.5) * tile).toFixed(1), 118, 'tận cùng', 'last digit', { size: 22, weight: 800, fill: ORANGE });
      /* digit sum line */
      var sumTxt = d.join(' + ') + ' = ' + t.sum;
      var fs = Math.min(34, 1100 / sumTxt.length);
      s += '<text x="320" y="188" text-anchor="middle" font-size="' + fs.toFixed(0) + '" font-weight="800" fill="#6d28d9">' + sumTxt + '</text>';
      s += '<line x1="40" y1="222" x2="600" y2="222" stroke="#e2e8f0" stroke-width="3"/>';
      s += badge(88, '2', t.by2) + badge(244, '5', t.by5) + badge(396, '3', t.by3) + badge(552, '9', t.by9);
      rulesSvg.innerHTML = s;

      KL.ui.clear(rulesOut);
      rulesOut.appendChild(bi({ vi: 'Chữ số tận cùng: ' + t.last, en: 'Last digit: ' + t.last }, 'span', 'wk-value'));
      rulesOut.appendChild(bi({ vi: 'Tổng các chữ số: ' + t.sum, en: 'Digit sum: ' + t.sum }, 'span', 'wk-value'));
      var f = model.fmt(n);
      function yn(ok, m) { return ok ? { vi: 'chia hết cho ' + m, en: 'divisible by ' + m } : { vi: 'không chia hết cho ' + m, en: 'not divisible by ' + m }; }
      var p2 = yn(t.by2, 2), p5 = yn(t.by5, 5), p3 = yn(t.by3, 3), p9 = yn(t.by9, 9);
      var msg = {
        vi: 'Tận cùng là ' + t.last + ', nên ' + f + ' ' + p2.vi + ' và ' + p5.vi + '. Tổng các chữ số là ' + t.sum + ', nên ' + f + ' ' + p3.vi + ' và ' + p9.vi + '.',
        en: 'The last digit is ' + t.last + ', so ' + f + ' is ' + p2.en + ' and ' + p5.en + '. The digit sum is ' + t.sum + ', so ' + f + ' is ' + p3.en + ' and ' + p9.en + '.'
      };
      if (t.last === 3 && !t.by3) {
        msg.vi += ' Tận cùng là 3 mà vẫn không chia hết cho 3: với 3 phải cộng các chữ số.';
        msg.en += ' It ends in 3 but is not divisible by 3: for 3 you add the digits.';
        ctx.done('last3');
      }
      if (t.by3 && !t.by9) {
        msg.vi += ' Chia hết cho 3 nhưng không chia hết cho 9: ' + t.sum + ' chia hết cho 3, không chia hết cho 9.';
        msg.en += ' Divisible by 3 but not by 9: ' + t.sum + ' is divisible by 3, not by 9.';
        ctx.done('by3not9');
      }
      KL.ui.clear(rulesMsg).appendChild(bi(msg));
    }

    wrap.appendChild(rowsPane);
    wrap.appendChild(rulesPane);
    function draw() {
      viewSeg.redraw(); nSeg.redraw(); preset.redraw();
      rowsPane.hidden = st.view !== 'rows'; rulesPane.hidden = st.view !== 'rules';
      if (st.view === 'rows') drawRows(); else drawRules();
    }
    draw();
    return { destroy: function () {} };
  }
  rowLab.model = model;

  KL.registerWidget('m6-divisibility/row-lab', rowLab);
})(typeof window !== 'undefined' ? window : globalThis);
