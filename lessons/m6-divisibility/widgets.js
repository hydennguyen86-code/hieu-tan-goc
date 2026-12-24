/* [Opus] m6-divisibility widgets: "row-lab" = two views.
 *  1. "Xếp hàng đều" (rows): the child chooses a number of candies and a number of equal rows, predicts how many are left
 *     over, and only then sees the picture, the equation and the sign. A strip of chips 1..n remembers every number of rows
 *     tried, so Ư(n) is built by hand (or with "try every number"). For 12, 15, 16 and 28 the child also predicts how many divisors.
 *     Only the first prediction of a case counts (model.newGame); a wrong one stays locked until another case is right first time.
 *  2. "Dấu hiệu" (rules): the child types a number; the picture shows its digits, the last digit picked out (tests for 2
 *     and 5), the digit sum (tests for 3 and 9) and four badges ⋮ 2, ⋮ 5, ⋮ 3, ⋮ 9. Tasks count only for a number the child typed.
 * Notation as SGK Toán 6 (Kết nối tri thức): a ⋮ b (a chia hết cho b), a ⋮̸ b, Ư(a), B(a); sets written {1; 2; 3} in Vietnamese.
 * Pure model: KL.widgets['m6-divisibility/row-lab'].model (no DOM).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var DIV = '⋮', NDIV = '⋮̸';
  var MAX_DIGITS = 9;
  /* numbers offered: none of them is worked out in a later question of the lesson */
  var CANDIES = [7, 12, 15, 16, 28, 30], PRESETS = [234, 3216, 7290, 1115, 98];
  /* numbers of later questions, so the random button skips them */
  var LATER = [17, 18, 20, 24, 36, 58, 123, 132, 233, 250, 252, 254, 349, 405, 738, 1001, 1002, 3708, 4302];
  /* how many divisors? the buttons in the order shown; the right one stands at a different place each time */
  var COUNTS = [{ n: 12, choices: [3, 6, 12] }, { n: 15, choices: [4, 3, 5] }, { n: 16, choices: [4, 8, 5] }, { n: 28, choices: [14, 4, 6] }];

  function isNat(n) { return typeof n === 'number' && isFinite(n) && n >= 0 && Math.floor(n) === n; }
  function need(n, what) { if (!isNat(n)) throw new Error('m6-divisibility: ' + what + ' must be a natural number: ' + n); }

  var model = {
    CANDIES: CANDIES, PRESETS: PRESETS, LATER: LATER, COUNTS: COUNTS,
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
    },
    /** Three buttons for "how many are left over?" when n candies go in `rows` rows. The wrong ones are likely mistakes: one row
     *  length too few taken out (rest + rows), the number still missing (rows − rest), the row length, "nothing". */
    restChoices: function (n, rows) {
      var a = model.arrange(n, rows), k = n + rows, out = [];
      var pool = a.rest ? [a.rest + rows, rows - a.rest, 0, a.cols, a.rest + 1] : [rows, 1, a.cols, 2, 3];
      for (var i = 0; out.length < 2; i++) { var v = pool[(i + (a.rest ? k % 3 : 0)) % pool.length]; if (v !== a.rest && out.indexOf(v) < 0) out.push(v); }
      out.splice(a.rest ? (k % 2 ? 0 : 2) : k % 3, 0, a.rest);
      return out;
    },
    /** Rules of a prediction game, no screen. answers = { key: right answer }. A case is open (null), waiting ({ pick, ok: null })
     *  or used ({ pick, ok }; pick null = the result was seen without a prediction). Only a case that is right at the first
     *  prediction opens the wrong ones again. */
    newGame: function (answers) {
      var keys = Object.keys(answers), state = {};
      function reset() { keys.forEach(function (k) { state[k] = null; }); }
      reset();
      return {
        has: function (key) { return Object.prototype.hasOwnProperty.call(answers, key); },
        get: function (key) { return state[key] || null; },
        used: function (key) { return Boolean(state[key] && state[key].ok !== null); },
        guess: function (key, val) { if (state[key] !== null) return false; state[key] = { pick: val, ok: null }; return true; },
        /** the result appears: true / false for a prediction, null when there was none or the case was already used */
        see: function (key) {
          var s = state[key];
          if (s && s.ok !== null) return null;
          var pick = s ? s.pick : null, ok = pick === answers[key];
          if (ok) keys.forEach(function (k) { if (state[k] && state[k].ok === false) state[k] = null; });
          state[key] = { pick: pick, ok: ok };
          return pick === null ? null : ok;
        },
        open: function () { return keys.some(function (k) { return !state[k] || state[k].ok === null; }); },
        reset: reset
      };
    },
    countAnswers: function () { var o = {}; COUNTS.forEach(function (c) { o[c.n] = model.divisors(c.n).length; }); return o; },
    /** every arrangement that leaves candies over: { '12:5': 2, … } */
    restAnswers: function () {
      var o = {};
      CANDIES.forEach(function (n) { for (var b = 1; b <= n; b++) if (n % b) o[n + ':' + b] = n % b; });
      return o;
    }
  };

  /* ---------- the widget ---------- */
  var PINK = '#f472b6', PINK_D = '#9d174d', RED = '#dc2626', GREEN = '#15803d', INK = '#1e293b', MUTED = '#64748b', ORANGE = '#ea580c';

  function rowLab(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    /* 12 candies in 3 rows are shown at the start, so nothing is asked about them */
    var st = { view: 'rows', n: 12, rows: 3, tried: { 3: true }, shown: { '12:3': true }, count: null, rest: null, num: 234, typed: false };
    var countGame = model.newGame(model.countAnswers()), restGame = model.newGame(model.restAnswers());
    KL.ui.addStyle('m6-divisibility', '.dv6-lab .wk-btn{min-height:48px;font-size:1rem;padding:.4rem .9rem}.dv6-lab .wk-seg button{min-height:46px;min-width:46px}.dv6-pane[hidden],.dv6-lab .wk-btn[hidden]{display:none}' +
      '.dv6-row{display:flex;flex-wrap:wrap;gap:.5rem .8rem;align-items:flex-end;margin-top:.6rem}' +
      '.dv6-predict{margin-top:.6rem;padding:.65rem .8rem;border-radius:12px;background:#eff6ff;border:2px solid #93c5fd}.dv6-predict[hidden],.dv6-predict .wk-seg[hidden]{display:none}' +
      '.dv6-predict .wk-seg{margin-top:.4rem}.dv6-predict .wk-seg button{min-width:72px}.dv6-predict button[aria-disabled="true"]:not([aria-pressed="true"]){opacity:.55;cursor:default}' +
      '.dv6-chips{display:flex;flex-wrap:wrap;gap:.3rem;margin-top:.5rem}.dv6-chip{min-width:2.2rem;text-align:center;border-radius:10px;padding:.2rem .35rem;font-weight:800;border:2px solid #cbd5e1;background:#fff;color:#64748b}' +
      '.dv6-chip.yes{background:#dcfce7;border-color:#15803d;color:#14532d}.dv6-chip.no{background:#f1f5f9;color:#64748b;text-decoration:line-through}.dv6-chip.now{outline:3px solid #7c3aed}' +
      '.dv6-big{font-size:1.25rem;font-weight:900}.dv6-in{font-size:1.4rem;font-weight:800;width:12rem;max-width:100%;min-height:48px;padding:.35rem .6rem;border:2px solid #94a3b8;border-radius:12px}');
    var wrap = h('div.dv6-lab');
    host.appendChild(wrap);

    /* buttons are made once and only repainted, so the keyboard focus stays on them */
    function seg(role, options, get, set) {
      var buttons = options.map(function (o) {
        return h('button', { type: 'button', 'data-value': String(o.value), onclick: function () { set(o.value); draw(); } },
          typeof o.label === 'string' ? h('span', { text: o.label }) : bi(o.label));
      });
      var box = h('div.wk-seg', { role: 'group', 'data-role': role }, buttons);
      return { node: box, buttons: buttons, redraw: function () { buttons.forEach(function (b, i) { b.setAttribute('aria-pressed', String(get() === options[i].value)); }); } };
    }
    function btn(role, label, fn) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: fn }, bi(label)); }
    function predictBox(role, onPick) {
      var prompt = h('div.wk-label'), values = [];
      var buttons = [0, 1, 2].map(function (i) { return h('button', { type: 'button', onclick: function () { onPick(values[i]); } }); });
      var group = h('div.wk-seg', { role: 'group', 'data-role': role }, buttons);
      var box = h('div.dv6-predict', { 'data-role': role + '-box' }, [prompt, group]);
      return { node: box, buttons: buttons, group: group, ask: function (text, choices, pick, locked) {
        KL.ui.clear(prompt).appendChild(bi(text));
        group.hidden = !choices;
        (choices || []).forEach(function (v, i) {
          values[i] = v;
          buttons[i].setAttribute('data-value', String(v));
          buttons[i].setAttribute('aria-pressed', String(pick === v));
          buttons[i].setAttribute('aria-disabled', String(Boolean(locked)));
          KL.ui.clear(buttons[i]).appendChild(h('span', { text: String(v) }));
        });
      } };
    }
    function add(m, x) { return { vi: m.vi + x.vi, en: m.en + x.en }; }

    var viewSeg = seg('view', [{ value: 'rows', label: { vi: 'Xếp hàng đều', en: 'Equal rows' } }, { value: 'rules', label: { vi: 'Dấu hiệu chia hết', en: 'Divisibility rules' } }],
      function () { return st.view; }, function (v) { st.view = v; });
    wrap.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Chế độ', en: 'Mode' }, 'span', 'wk-label'), viewSeg.node])]));

    /* ===== view 1: equal rows ===== */
    var rowsPane = h('div.dv6-pane');
    var rowsSvg = S.create(400, 300, { alt: { vi: 'Kẹo và ô kẹo dư. Trước khi con đoán, kẹo để chung một đống; sau đó kẹo xếp thành các hàng bằng nhau.', en: 'The candies and a box for leftovers. Before you predict, the candies lie in one heap; then they stand in equal rows.' } });
    var rowsOut = h('div.wk-readout', { 'data-role': 'rows-out' });
    var chips = h('div.dv6-chips', { 'data-role': 'chips' });
    var setOut = h('div.wk-value', { 'data-role': 'set' });
    var rowsMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'rows-msg' });
    var nSeg = seg('n', CANDIES.map(function (v) { return { value: v, label: String(v) }; }), function () { return st.n; }, setN);
    var countBox = predictBox('guess', function (v) { if (countGame.guess(String(st.n), v)) { st.count = null; draw(); } });
    var restBox = predictBox('rest-guess', function (v) {
      var key = st.n + ':' + st.rows, a = model.arrange(st.n, st.rows);
      if (!covered()) return;
      var ok = v === a.rest;
      if (restGame.has(key)) { restGame.guess(key, v); restGame.see(key); }
      st.shown[key] = true; st.tried[st.rows] = true; st.rest = { ok: ok, pick: v }; st.count = null;
      seeCount();
      if (ok && a.rest > 0) ctx.done('rest');
      draw();
      rowsPlus.focus({ preventScroll: true });   // the prediction buttons are gone now
    });
    /** the arrangement on screen still waits for a prediction */
    function covered() {
      var key = st.n + ':' + st.rows;
      return restGame.has(key) ? !restGame.used(key) : !st.shown[key];
    }
    function allTried() { for (var d = 1; d <= st.n; d++) if (!st.tried[d]) return false; return true; }
    /** every number of rows is tried: now the number of divisors is known, with or without a prediction */
    function seeCount() {
      var key = String(st.n);
      if (!allTried() || !countGame.has(key) || countGame.used(key)) return;
      var before = countGame.get(key), ok = countGame.see(key);
      st.count = { ok: ok, pick: before ? before.pick : null };
      if (ok && st.n === 12) ctx.done('all12');
    }
    function setN(v) {
      if (v === st.n) return;                  // the same number again changes nothing: the mark stays
      st.n = v; st.rows = Math.min(st.rows, v); st.tried = {}; st.count = st.rest = null;
      if (!covered()) st.tried[st.rows] = true;
    }
    function setRows(v) {
      st.rows = Math.max(1, Math.min(st.n, v)); st.count = st.rest = null;
      if (!covered()) { st.tried[st.rows] = true; seeCount(); }
      draw();
    }
    var rowsMinus = btn('rows-minus', { vi: '−1 hàng', en: '−1 row' }, function () { setRows(st.rows - 1); });
    var rowsPlus = btn('rows-plus', { vi: '+1 hàng', en: '+1 row' }, function () { setRows(st.rows + 1); });
    var tryAll = btn('try-all', { vi: 'Thử hết số hàng', en: 'Try every number of rows' }, function () {
      for (var r = 1; r <= st.n; r++) st.tried[r] = true;
      st.count = st.rest = null;
      seeCount(); draw();
    });
    var again = btn('again', { vi: 'Đoán lại từ đầu', en: 'Predict all again' }, function () {
      if (!countGame.open()) countGame.reset();
      if (!restGame.open()) restGame.reset();
      st.tried = {}; st.count = st.rest = null;
      if (!covered()) st.tried[st.rows] = true;
      draw(); nSeg.buttons[CANDIES.indexOf(st.n)].focus({ preventScroll: true });
    });
    rowsPane.appendChild(h('div.dv6-row', null, [
      h('div.wk-group', null, [bi({ vi: 'Số kẹo', en: 'Candies' }, 'span', 'wk-label'), nSeg.node]),
      h('div.wk-group', null, [bi({ vi: 'Số hàng', en: 'Rows' }, 'span', 'wk-label'), h('div.dv6-row', { style: 'margin-top:0' }, [rowsMinus, rowsPlus, tryAll, again])])
    ]));
    rowsPane.appendChild(countBox.node);
    rowsPane.appendChild(rowsSvg);
    rowsPane.appendChild(restBox.node);
    rowsPane.appendChild(rowsOut);
    rowsPane.appendChild(rowsMsg);
    rowsPane.appendChild(h('div', null, [bi({ vi: 'Số hàng đã thử (xanh: xếp đều, gạch: còn dư)', en: 'Rows tried (green: equal rows, crossed: some left over)' }, 'span', 'wk-label'), chips]));
    rowsPane.appendChild(h('div.wk-readout', null, [setOut]));

    function candy(x, y, r, left) {
      return '<circle class="' + (left ? 'left' : 'in') + '" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="' + (left ? '#fecaca' : PINK) + '" stroke="' + (left ? RED : PINK_D) + '" stroke-width="2"/>';
    }
    function text(x, y, s, size, fill) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + size + '" font-weight="900" fill="' + fill + '">' + s + '</text>'; }
    function side(fill, stroke) { return '<rect x="284" y="12" width="106" height="276" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3" stroke-dasharray="9 6"/>'; }
    function rowsPicture(n, a, hide) {
      var s = '', i, j;
      if (hide) {   // one heap: says nothing about the rows
        for (i = 0; i < n; i++) s += candy(34 + (i % 6) * 40 + (i * 7) % 5 * 2, 60 + Math.floor(i / 6) * 42 + (i * 5) % 7 * 2, 12, false);
        return s + side('#f8fafc', MUTED) + text(337, 164, '?', 48, MUTED);
      }
      /* full rows in the area x 14..270, y 14..286 */
      var W = 256, H = 272, cell = Math.min(46, W / a.cols, H / a.rows), r = Math.max(3, cell * 0.36), gw = a.cols * cell, gh = a.rows * cell, x0 = 14 + (W - gw) / 2, y0 = 14 + (H - gh) / 2;
      s += '<rect x="' + (x0 - 5).toFixed(1) + '" y="' + (y0 - 5).toFixed(1) + '" width="' + (gw + 10).toFixed(1) + '" height="' + (gh + 10).toFixed(1) + '" rx="10" fill="#fdf2f8" stroke="' + PINK_D + '" stroke-width="3"/>';
      for (i = 0; i < a.rows; i++) for (j = 0; j < a.cols; j++) s += candy(x0 + j * cell + cell / 2, y0 + i * cell + cell / 2, r, false);
      s += side(a.rest ? '#fff1f2' : '#f0fdf4', a.rest ? RED : GREEN) + S.t(337, 48, 'dư ' + a.rest, a.rest + ' left', { size: 26, weight: 900, fill: a.rest ? RED : GREEN });
      for (i = 0; i < a.rest; i++) s += candy(301 + (i % 4) * 24, 112 + Math.floor(i / 4) * 26, 9, true);
      if (!a.rest) s += '<path d="M314,166 l18,20 l32,-40" fill="none" stroke="' + GREEN + '" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>';
      return s;
    }

    var LOCK_ALL = { vi: ' Con bấm “Đoán lại từ đầu” để đoán tiếp.', en: ' Press “Predict all again” to go on.' };
    function drawCount() {
      var key = String(st.n), c = COUNTS.filter(function (x) { return x.n === st.n; })[0], s = c && countGame.get(key);
      countBox.node.hidden = !c || Boolean(s && s.ok);
      if (countBox.node.hidden) return;
      if (countGame.used(key)) {
        countBox.ask(countGame.open() ? { vi: 'Ô đoán số ước của ' + key + ' tạm khoá. Con đoán đúng ngay lần đầu với một số kẹo khác thì ô này mở lại.', en: 'The prediction for ' + key + ' is locked. Get another number of candies right at the first try to open it again.' }
          : add({ vi: 'Ô đoán số ước của ' + key + ' tạm khoá.', en: 'The prediction for ' + key + ' is locked.' }, LOCK_ALL), null);
        return;
      }
      countBox.ask({ vi: 'Đoán trước: ' + key + ' có mấy cách xếp đều (mấy ước)? Chỉ lần đoán đầu được tính.', en: 'Predict first: how many equal-row ways (divisors) does ' + key + ' have? Only the first prediction counts.' }, c.choices, s ? s.pick : null, s);
    }
    function drawRows() {
      var n = st.n, a = model.arrange(n, st.rows), hide = covered(), all = allTried(), divs = model.divisors(n), msg;
      rowsSvg.innerHTML = rowsPicture(n, a, hide);
      rowsMinus.disabled = st.rows <= 1; rowsPlus.disabled = st.rows >= n;
      again.hidden = countGame.open() && restGame.open();
      drawCount();
      restBox.node.hidden = !hide;
      if (hide) restBox.ask({ vi: 'Xếp ' + n + ' viên kẹo thành ' + a.rows + ' hàng bằng nhau, nhiều nhất có thể. Còn dư mấy viên?', en: 'Put ' + n + ' candies in ' + a.rows + ' equal rows, as many in each as possible. How many are left over?' }, model.restChoices(n, a.rows), null, false);

      KL.ui.clear(rowsOut);
      if (hide) rowsOut.appendChild(bi({ vi: n + ' viên kẹo, ' + a.rows + ' hàng', en: n + ' candies, ' + a.rows + (a.rows === 1 ? ' row' : ' rows') }, 'span', 'wk-value'));
      else {
        rowsOut.appendChild(bi({ vi: a.rows + ' hàng, mỗi hàng ' + a.cols + ' kẹo, dư ' + a.rest, en: a.rows + (a.rows === 1 ? ' row, ' : ' rows, ') + a.cols + ' in each, ' + a.rest + ' left over' }, 'span', 'wk-value'));
        rowsOut.appendChild(h('span.wk-value.dv6-big', { 'data-role': 'eq', text: n + ' = ' + a.cols + ' · ' + a.rows + (a.rest ? ' + ' + a.rest : '') }));
        rowsOut.appendChild(h('span.wk-value.dv6-big', { 'data-role': 'sign', text: n + ' ' + (a.exact ? DIV : NDIV) + ' ' + a.rows }));
      }

      KL.ui.clear(chips);
      for (var d = 1; d <= n; d++) {
        chips.appendChild(h('span.dv6-chip' + (st.tried[d] ? (n % d === 0 ? '.yes' : '.no') : '') + (d === st.rows ? '.now' : ''), { text: String(d), 'data-d': String(d) }));
      }
      var found = divs.filter(function (x) { return st.tried[x]; });
      KL.ui.clear(setOut).appendChild(bi(all
        ? { vi: 'Ư(' + n + ') = ' + model.setText(divs, 'vi'), en: 'Divisors of ' + n + ': ' + model.setText(divs, 'en') }
        : { vi: 'Ước của ' + n + ' đã tìm được: ' + (found.length ? found.join('; ') : 'chưa có'), en: 'Divisors of ' + n + ' found so far: ' + (found.length ? found.join(', ') : 'none yet') }));

      if (hide) msg = { vi: 'Con đoán số viên dư để máy xếp kẹo.', en: 'Predict how many are left over, then the machine lines them up.' };
      else if (a.exact) msg = { vi: 'Xếp đều, không dư. ' + n + ' = ' + a.cols + ' · ' + a.rows + ' nên ' + n + ' ' + DIV + ' ' + a.rows + ': ' + a.rows + ' là ước của ' + n + ', ' + n + ' là bội của ' + a.rows + '.',
        en: 'Equal rows, nothing left. ' + n + ' = ' + a.cols + ' · ' + a.rows + ', so ' + n + ' is divisible by ' + a.rows + ': ' + a.rows + ' is a divisor of ' + n + ' and ' + n + ' is a multiple of ' + a.rows + '.' };
      else msg = { vi: 'Còn dư ' + a.rest + ' viên, không đủ chia thêm mỗi hàng 1 viên. ' + n + ' không chia hết cho ' + a.rows + ', nên ' + a.rows + ' không phải là ước của ' + n + '.',
        en: a.rest + ' left over, not enough to give every row one more. ' + n + ' is not divisible by ' + a.rows + ', so ' + a.rows + ' is not a divisor of ' + n + '.' };
      if (st.rest && !hide) {
        if (st.rest.ok) msg = add({ vi: 'Đoán đúng! ', en: 'Right prediction! ' }, msg);
        else {
          msg = add({ vi: 'Con đoán dư ' + st.rest.pick + ', thật ra dư ' + a.rest + '. ', en: 'You predicted ' + st.rest.pick + ' left over, but it is ' + a.rest + '. ' }, msg);
          msg = add(msg, restGame.open() ? { vi: ' Con thử đoán với một số hàng khác.', en: ' Try predicting for another number of rows.' } : LOCK_ALL);
        }
      }
      if (all) {
        var other = countGame.open() ? { vi: ' Con thử đoán với một số kẹo khác.', en: ' Try predicting for another number of candies.' } : LOCK_ALL, t;
        if (st.count && st.count.ok) t = { vi: 'Đoán đúng! ' + n + ' có ' + divs.length + ' ước, trong đó có 1 và chính số ' + n + '.', en: 'Right prediction! ' + n + ' has ' + divs.length + ' divisors, including 1 and ' + n + ' itself.' };
        else if (st.count && st.count.pick !== null) t = add({ vi: 'Con đoán ' + st.count.pick + ', thật ra có ' + divs.length + ' ước.', en: 'You predicted ' + st.count.pick + ', but there are ' + divs.length + ' divisors.' }, other);
        else {
          t = { vi: 'Con đã thử hết: ' + n + ' có ' + divs.length + ' ước, trong đó có 1 và chính số ' + n + '.', en: 'You tried them all: ' + n + ' has ' + divs.length + ' divisors, including 1 and ' + n + ' itself.' };
          if (st.count) t = add(add(t, { vi: ' Con xem kết quả trước khi đoán nên lần này chưa tính.', en: ' You saw the result before predicting, so this one does not count.' }), other);
        }
        msg = hide ? t : st.count ? add(t, { vi: ' ' + msg.vi, en: ' ' + msg.en }) : add(msg, { vi: ' ' + t.vi, en: ' ' + t.en });
      }
      KL.ui.clear(rowsMsg).appendChild(bi(msg));
    }

    /* ===== view 2: divisibility rules ===== */
    var rulesPane = h('div.dv6-pane');
    var rulesSvg = S.create(400, 290, { alt: { vi: 'Các chữ số của số, chữ số tận cùng tô cam, tổng các chữ số và bốn dấu hiệu chia hết cho 2, 5, 3, 9', en: 'The digits of the number, the last digit in orange, the digit sum and the four tests for 2, 5, 3 and 9' } });
    var input = h('input.dv6-in', { type: 'text', inputmode: 'numeric', 'data-role': 'num', value: '234', 'aria-label': 'Nhập một số / Type a number' });
    var rulesOut = h('div.wk-readout', { 'data-role': 'rules-out' });
    var rulesMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'rules-msg' });
    var bad = false, given = { 234: true };    // every number the machine has put in the box
    function put(v) { st.num = v; given[v] = true; st.typed = false; input.value = model.fmt(v); bad = false; }
    function check() {
      var v = model.parse(input.value);
      bad = v === null;
      if (!bad) { st.num = v; st.typed = !given[v] && PRESETS.indexOf(v) < 0; }
      draw();
    }
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
    var preset = seg('preset', PRESETS.map(function (v) { return { value: v, label: model.fmt(v) }; }), function () { return bad ? null : st.num; }, put);
    rulesPane.appendChild(rulesSvg);
    rulesPane.appendChild(h('div.dv6-row', null, [
      h('div.wk-group', null, [bi({ vi: 'Nhập một số (tối đa 9 chữ số)', en: 'Type a number (up to 9 digits)' }, 'span', 'wk-label'), input]),
      btn('check', { vi: 'Kiểm tra', en: 'Check' }, check),
      btn('random', { vi: 'Số ngẫu nhiên', en: 'Random number' }, function () {
        var len = 2 + Math.floor(Math.random() * 4), v = 1 + Math.floor(Math.random() * 9);
        for (var i = 1; i < len; i++) v = v * 10 + Math.floor(Math.random() * 10);
        while (LATER.indexOf(v) >= 0) v++;
        put(v); draw();
      })
    ]));
    rulesPane.appendChild(h('div.dv6-row', null, [h('div.wk-group', null, [bi({ vi: 'Hoặc chọn', en: 'Or pick' }, 'span', 'wk-label'), preset.node])]));
    rulesPane.appendChild(rulesOut);
    rulesPane.appendChild(rulesMsg);

    function badge(x, label, ok) {
      return '<rect x="' + (x - 43) + '" y="210" width="86" height="64" rx="14" fill="' + (ok ? '#dcfce7' : '#fee2e2') + '" stroke="' + (ok ? GREEN : RED) + '" stroke-width="3"/>' +
        text(x, 252, DIV + ' ' + label, 30, ok ? GREEN : RED) + (ok ? '' : '<line class="slash" x1="' + (x - 23) + '" y1="256" x2="' + (x - 9) + '" y2="228" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>');
    }
    function drawRules() {
      if (bad) {
        rulesSvg.innerHTML = text(200, 160, '?', 48, RED);
        KL.ui.clear(rulesOut);
        KL.ui.clear(rulesMsg).appendChild(bi({ vi: 'Con chỉ gõ chữ số thôi nhé (tối đa 9 chữ số), ví dụ 1 250.', en: 'Type digits only (up to 9), for example 1 250.' }));
        return;
      }
      var n = st.num, d = model.digits(n), t = model.test(n), L = d.length, tile = Math.min(46, Math.floor(380 / L)), x0 = 200 - L * tile / 2, s = '';
      d.forEach(function (dg, i) {
        var last = i === L - 1, x = x0 + i * tile;
        s += '<rect x="' + (x + 2).toFixed(1) + '" y="12" width="' + (tile - 4).toFixed(1) + '" height="54" rx="9" fill="' + (last ? '#ffedd5' : '#ede9fe') + '" stroke="' + (last ? ORANGE : '#7c3aed') + '" stroke-width="' + (last ? 4 : 2.5) + '"/>' +
          text((x + tile / 2).toFixed(1), 50, dg, 32, INK);
      });
      s += S.t(Math.min(340, x0 + (L - 0.5) * tile).toFixed(1), 94, 'tận cùng', 'last digit', { size: 23, weight: 800, fill: '#c2410c' });
      /* digit sum: one line up to 6 digits, else two */
      var parts = L > 6 ? [d.slice(0, 5).join(' + ') + ' +', d.slice(5).join(' + ') + ' = ' + t.sum] : [d.join(' + ') + ' = ' + t.sum];
      parts.forEach(function (p, i) { s += text(200, (parts.length > 1 ? 152 : 164) + i * 30, p, 26, '#6d28d9'); });
      s += '<line x1="14" y1="198" x2="386" y2="198" stroke="#e2e8f0" stroke-width="3"/>';
      s += badge(56, '2', t.by2) + badge(152, '5', t.by5) + badge(248, '3', t.by3) + badge(344, '9', t.by9);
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
      var last3 = t.last === 3 && !t.by3, only3 = t.by3 && !t.by9;
      if (last3) msg = add(msg, { vi: ' Tận cùng là 3 mà vẫn không chia hết cho 3: với 3 phải cộng các chữ số.', en: ' It ends in 3 but is not divisible by 3: for 3 you add the digits.' });
      if (only3) msg = add(msg, { vi: ' Tổng ' + t.sum + ' chia hết cho 3 mà không chia hết cho 9, nên ' + f + ' cũng vậy.', en: ' The digit sum ' + t.sum + ' is divisible by 3 but not by 9, and so is ' + f + '.' });
      if (st.typed) { if (last3) ctx.done('last3'); if (only3) ctx.done('by3not9'); }
      else if (last3 || only3) msg = add(msg, { vi: ' Số này máy cho sẵn. Con tự nghĩ rồi gõ một số khác như thế nhé.', en: ' The machine gave you this one. Now think of another such number and type it.' });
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
