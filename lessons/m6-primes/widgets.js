/* [Opus] m6-primes widgets: "prime-lab" = two views.
 *   "Sàng số" (sieve): a 1–100 board of big buttons. 1 is already crossed out (neither prime nor composite).
 *     The child presses the smallest number not crossed out yet: it is circled (prime) and all its other
 *     multiples are crossed out (composite). After 7, every number left is prime (11 · 11 = 121 > 100).
 *     Before 3, 5 and 7 the child predicts the first number that will be newly crossed out. Only the first guess at each of
 *     them counts; after a miss that number stays closed until another one is right at its first guess (see model.book).
 *   "Cây thừa số" (factor tree): the child picks a start number and presses prime divisors 2, 3, 5, 7.
 *     Each press splits the current composite into prime × quotient; the tree grows until every leaf is prime.
 *     The column method (sơ đồ cột) is drawn next to the tree from the same steps. The lab never says by itself that the tree
 *     is finished: the child has to judge it and press "Cây đã xong". A run with a wrong press does not count.
 * Pure model (no DOM) is exposed as KL.widgets['m6-primes/prime-lab'].model for unit tests.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };

  var model = {
    MAX: 100,
    STARTS: [48, 54, 60, 84, 100, 105, 97],   // never a number of a later question (72, 36, 90)
    BUTTONS: [2, 3, 5, 7],
    /** n is prime: a natural number greater than 1 whose only divisors are 1 and n. */
    isPrime: function (n) {
      if (typeof n !== 'number' || n % 1 !== 0 || n < 2) return false;
      for (var d = 2; d * d <= n; d++) if (n % d === 0) return false;
      return true;
    },
    /** 'prime' | 'composite' | 'neither' (0 and 1). */
    kind: function (n) { return n < 2 ? 'neither' : (model.isPrime(n) ? 'prime' : 'composite'); },
    /** All divisors of n (n >= 1), smallest first. */
    divisors: function (n) { var out = []; for (var d = 1; d <= n; d++) if (n % d === 0) out.push(d); return out; },
    /** Primes <= max, smallest first. */
    sieve: function (max) { var out = []; for (var n = 2; n <= max; n++) if (model.isPrime(n)) out.push(n); return out; },
    /** Prime factorization of n >= 2 as [[p, k], ...], p ascending. For a prime p it is [[p, 1]]. n < 2 gives []. */
    factorize: function (n) {
      var out = [];
      if (!(n >= 2) || n % 1 !== 0) return out;
      for (var p = 2; p * p <= n; p++) {
        var k = 0;
        while (n % p === 0) { n = n / p; k++; }
        if (k) out.push([p, k]);
      }
      if (n > 1) out.push([n, 1]);
      return out;
    },
    /** [[2,2],[3,1]] -> [2, 2, 3] */
    expand: function (list) { var out = []; list.forEach(function (pk) { for (var i = 0; i < pk[1]; i++) out.push(pk[0]); }); return out; },
    /** [2, 3, 2] -> [[2, 2], [3, 1]] (sorted) */
    group: function (flat) {
      var out = [];
      flat.slice().sort(function (a, b) { return a - b; }).forEach(function (p) {
        var last = out[out.length - 1];
        if (last && last[0] === p) last[1]++; else out.push([p, 1]);
      });
      return out;
    },
    product: function (list) { return model.expand(list).reduce(function (a, b) { return a * b; }, 1); },
    sup: function (k) { return String(k).split('').map(function (c) { return SUP[c]; }).join(''); },
    /** "2² · 3 · 5". Accepts [[p, k], ...] or a flat list of primes in any order. */
    formatFactors: function (list) {
      if (list.length && typeof list[0] === 'number') list = model.group(list);
      return list.map(function (pk) { return pk[1] > 1 ? pk[0] + model.sup(pk[1]) : String(pk[0]); }).join(' · ');
    },
    /** One split of the factor tree: n = p × (n / p) with p a prime divisor of n.
     *  { ok, reason: 'leaf' (n is prime or < 2, nothing to split) | 'not-prime' | 'not-divisor', left, right, rightPrime, rem } */
    treeStep: function (n, p) {
      if (n < 2 || model.isPrime(n)) return { ok: false, reason: 'leaf' };
      if (!model.isPrime(p)) return { ok: false, reason: 'not-prime' };
      if (n % p !== 0) return { ok: false, reason: 'not-divisor', rem: n % p };
      return { ok: true, left: p, right: n / p, rightPrime: model.isPrime(n / p) };
    },
    /** Apply a sequence of prime presses to n; stops at the first press that does not split.
     *  { rest, primes (accepted presses), done (rest is prime), rows (column method: [[value, prime], ...]) } */
    grow: function (n, seq) {
      var rest = n, primes = [], rows = [];
      for (var i = 0; i < seq.length; i++) {
        var st = model.treeStep(rest, seq[i]);
        if (!st.ok) break;
        rows.push([rest, st.left]);
        primes.push(st.left);
        rest = st.right;
      }
      var done = model.isPrime(rest);
      if (done) { rows.push([rest, rest]); rows.push([1, null]); }
      return { rest: rest, primes: primes, done: done, rows: rows };
    },
    /* ---------- first guesses ---------- */
    /** The three guesses offered before circling 3, 5 or 7; the right one is p · p, at a different place each time. */
    GUESSES: { 3: [9, 6, 12], 5: [10, 15, 25], 7: [14, 49, 21] },
    /** First number newly crossed out when p is circled on a board where the smaller primes are done. */
    firstNew: function (p) { return p * p; },
    /** A record of first guesses: state[key] is undefined (still open), 'right' or 'used' (missed, or the result was seen first). */
    book: function (keys) { return { keys: keys.map(String), state: {} }; },
    bookOpen: function (b, key) { return !b.state[key]; },
    /** Records the FIRST guess of a case and returns true; later guesses change nothing. A right one opens the missed cases again. */
    bookPut: function (b, key, ok) {
      if (b.state[key]) return false;
      if (ok) b.keys.forEach(function (k) { if (b.state[k] === 'used') delete b.state[k]; });
      b.state[key] = ok ? 'right' : 'used';
      return true;
    },
    bookRight: function (b) { return b.keys.filter(function (k) { return b.state[k] === 'right'; }).length; },
    /** No case is open any more. */
    bookSpent: function (b) { return b.keys.every(function (k) { return b.state[k]; }); },
    /* ---------- sieve of Eratosthenes ---------- */
    sieveStart: function (max) { return { max: max || model.MAX, circled: [], crossed: {} }; },
    /** Smallest number >= 2 neither circled nor crossed out (null when none is left). */
    sieveNext: function (st) {
      for (var n = 2; n <= st.max; n++) if (st.circled.indexOf(n) < 0 && !st.crossed[n]) return n;
      return null;
    },
    sieveDone: function (st) { return model.sieveNext(st) === null; },
    /** Press n. result: 'one' | 'prime' (already circled) | 'crossed' (by: the prime that crossed it) |
     *  'not-next' (next: the number to press first) | 'circle' (p, added: newly crossed multiples, finished, auto: primes circled at the end). */
    sieveClick: function (st, n) {
      if (n === 1) return { state: st, result: 'one' };
      if (st.circled.indexOf(n) >= 0) return { state: st, result: 'prime' };
      if (st.crossed[n]) return { state: st, result: 'crossed', by: st.crossed[n] };
      var next = model.sieveNext(st);
      if (n !== next) return { state: st, result: 'not-next', next: next };
      var ns = { max: st.max, circled: st.circled.concat([n]), crossed: Object.assign({}, st.crossed) }, added = [];
      for (var m = 2 * n; m <= st.max; m += n) if (!ns.crossed[m]) { ns.crossed[m] = n; added.push(m); }
      var after = model.sieveNext(ns), auto = [];
      var finished = after === null || after * after > st.max;
      if (finished) for (var k = 2; k <= st.max; k++) if (ns.circled.indexOf(k) < 0 && !ns.crossed[k]) { ns.circled.push(k); auto.push(k); }
      return { state: ns, result: 'circle', p: n, added: added, finished: finished, auto: auto, after: after };
    }
  };

  var CROSS = { 2: '#2563eb', 3: '#ea580c', 5: '#9333ea', 7: '#db2777' };

  function primeLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var st = { view: 'sieve', sieve: model.sieveStart(model.MAX), ask: 0, picked: null, n: 60, seq: [], closed: false, clean: true };
    var book = model.book([3, 5, 7]);
    var finishedTrees = {}, ticked = {};
    function done(id) { if (!ticked[id]) { ticked[id] = true; ctx.done(id); } }
    KL.ui.addStyle('m6-primes',
      '.mp-lab .wk-btn.mp-big{min-height:48px;font-size:1rem;padding:.4rem 1rem}.mp-pane[hidden],.mp-ask[hidden]{display:none}' +
      '.mp-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;align-items:flex-end;margin-top:.6rem}' +
      '.mp-grid{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:4px;max-width:560px;margin:.4rem 0}' +
      '.mp-cell{min-height:42px;padding:0;font:800 1rem/1 inherit;font-family:inherit;border-radius:10px;border:2px solid #cbd5e1;background:#ffffff;color:#1e293b;cursor:pointer}' +
      '.mp-cell.is-prime{border:3px solid #16a34a;background:#dcfce7;color:#14532d;border-radius:999px}' +
      '.mp-cell.is-crossed{background:#f1f5f9;color:#64748b;text-decoration:line-through;text-decoration-thickness:3px}' +
      '.mp-cell.is-one{background:#e2e8f0;color:#64748b;text-decoration:line-through;text-decoration-thickness:3px;text-decoration-color:#64748b}' +
      '.mp-cell.is-new{box-shadow:0 0 0 3px #fde68a inset}' +
      '@media (max-width:480px){.mp-cell[data-n="100"]{font-size:.75rem}}' +
      '.mp-ask{margin-top:.6rem;padding:.6rem .8rem;border-radius:12px;border:2px solid #c2410c;background:#fff7ed}' +
      '.mp-ask .wk-seg button{min-width:64px;min-height:48px;font-size:1.15rem}.mp-ask .wk-seg button[aria-disabled="true"]{cursor:default}.mp-ask .wk-seg button[aria-disabled="true"][aria-pressed="false"]{opacity:.5}' +
      '.mp-primes .wk-btn{min-width:56px;min-height:52px;font-size:1.25rem;font-weight:800}' +
      '.mp-eq{font-weight:800;font-size:1.2rem;margin-top:.5rem;min-height:1.6rem}');

    var root0 = h('div.mp-lab');
    host.appendChild(root0);

    /** A row of choice buttons. The buttons stay the same elements, so the keyboard focus is kept. */
    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': KL.i18n.plain(label) });
      var btns = options.map(function (o) {
        var b = h('button', { type: 'button', 'data-value': String(o.value), onclick: function () { set(o.value); draw(); } },
          bi(typeof o.label === 'string' ? { vi: o.label, en: o.label } : o.label));
        box.appendChild(b);
        return b;
      });
      function draw() { btns.forEach(function (b, i) { b.setAttribute('aria-pressed', get() === options[i].value ? 'true' : 'false'); }); }
      draw();
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }
    function say(box, m) { KL.ui.clear(box).appendChild(bi(m)); }
    function join(a, b) { return { vi: a.vi + ' ' + b.vi, en: a.en + ' ' + b.en }; }

    root0.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn chế độ', en: 'Mode' }, [
      { value: 'sieve', label: { vi: 'Sàng số', en: 'Number sieve' } },
      { value: 'tree', label: { vi: 'Cây thừa số', en: 'Factor tree' } }
    ], function () { return st.view; }, function (v) { st.view = v; showView(); }, 'view')]));

    /* ---------- SIEVE pane ---------- */
    var sievePane = h('div.mp-pane', { 'data-role': 'sieve-pane' });
    var grid = h('div.mp-grid', { role: 'group', 'data-role': 'sieve-grid', 'aria-label': KL.i18n.plain({ vi: 'Bảng số từ 1 đến 100', en: 'Number board from 1 to 100' }) });
    var cells = [];
    for (var n = 1; n <= model.MAX; n++) {
      (function (k) {
        var b = h('button.mp-cell', { type: 'button', 'data-n': String(k), onclick: function () { press(k); } }, String(k));
        cells[k] = b; grid.appendChild(b);
      })(n);
    }
    var askText = h('div.wk-label', { 'data-role': 'ask-text', 'aria-live': 'polite' });
    var guessBox = h('div.wk-seg', { role: 'group', 'data-role': 'guess', 'aria-label': KL.i18n.plain({ vi: 'Các số để đoán', en: 'Numbers to choose from' }) });
    var guessBtns = [0, 1, 2].map(function (i) {
      var b = h('button', { type: 'button', onclick: function () { guess(i); } });
      guessBox.appendChild(b);
      return b;
    });
    var askBox = h('div.mp-ask', { 'data-role': 'ask' }, [askText, guessBox]);
    var sieveOut = h('div.wk-readout', { 'data-role': 'sieve-out' });
    var sieveMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'sieve-msg' });
    var nextBtn = h('button.wk-btn.mp-big', { type: 'button', 'data-role': 'sieve-next', onclick: helpNext }, bi({ vi: 'Gạch tiếp giúp con', en: 'Do the next step' }));
    var sieveReset = h('button.wk-btn.mp-big', { type: 'button', 'data-role': 'sieve-reset', onclick: function () {
      st.sieve = model.sieveStart(model.MAX); st.ask = 0; lastNew = [];
      if (!ticked['sieve-all'] && model.bookSpent(book)) book = model.book([3, 5, 7]);   // every guess used up: a new round
      say(sieveMsg, START); drawSieve();
    } }, bi({ vi: 'Làm lại', en: 'Reset' }));
    [grid, askBox, sieveMsg, h('div.mp-row', null, [nextBtn, sieveReset]), sieveOut].forEach(function (x) { sievePane.appendChild(x); });
    var lastNew = [];
    var START = { vi: 'Số 1 đã bị gạch: 1 chỉ có một ước nên không là số nguyên tố, cũng không là hợp số. Con bấm số nhỏ nhất chưa bị gạch.', en: '1 is already crossed out: it has only one divisor, so it is neither prime nor composite. Press the smallest number not crossed out.' };

    /** The child presses a number. Before 3, 5 and 7 (first time) the board waits for a prediction. */
    function press(k) {
      if (k === model.sieveNext(st.sieve) && model.GUESSES[k] && model.bookOpen(book, k)) {
        if (st.ask === k && st.picked === null) return;
        st.ask = k; st.picked = null; lastNew = [];
        say(sieveMsg, { vi: 'Con đoán trước, rồi máy mới gạch.', en: 'Predict first, then the board crosses numbers out.' });
        drawSieve();
        return;
      }
      st.ask = 0;
      var r = model.sieveClick(st.sieve, k);
      if (r.result !== 'circle') { lastNew = []; say(sieveMsg, info(r, k)); drawSieve(); return; }
      var before = book.state[k];
      circle(r, k === 2 ? added(r)
        : before === 'right' ? { vi: 'Số ' + k + ' con đã đoán đúng rồi.', en: 'You already predicted ' + k + ' correctly.' }
          : { vi: 'Lượt đoán ở số ' + k + ' đã dùng rồi, lần này con chỉ xem lại. Khi con đoán đúng ngay ở số khác, số ' + k + ' sẽ mở lại.', en: 'Your guess at ' + k + ' is used up, so this time you only look. When you are right first time at another number, ' + k + ' opens again.' });
      if (k === 2) done('sieve-2');
    }
    function guess(i) {
      var p = st.ask;
      if (!p || st.picked !== null) return;   // only the first guess counts
      var v = model.GUESSES[p][i], first = model.firstNew(p), ok = v === first, early = [];
      for (var k = 2 * p; k < first; k += p) early.push(k);
      st.picked = v;
      model.bookPut(book, p, ok);
      var why = { vi: early.join(', ') + ' đã bị gạch từ trước.', en: early.join(', ') + (early.length > 1 ? ' were' : ' was') + ' crossed out before.' };
      circle(model.sieveClick(st.sieve, p), ok
        ? join({ vi: 'Con đoán đúng: số đầu tiên bị gạch thêm là ' + first + '.', en: 'Your prediction is right: the first number newly crossed out is ' + first + '.' }, why)
        : join({ vi: 'Chưa khớp: con đoán ' + v + ', còn số đầu tiên bị gạch thêm là ' + first + '.', en: 'Not a match: you predicted ' + v + ', but the first number newly crossed out is ' + first + '.' }, why));
    }
    function helpNext() {
      var p = model.sieveNext(st.sieve);
      if (!p) return;
      st.ask = 0;
      var skipped = model.GUESSES[p] && model.bookPut(book, p, false), r = model.sieveClick(st.sieve, p), m = added(r);
      if (p === 2 && !ticked['sieve-2']) m = join(m, { vi: 'Máy bấm giúp nên chưa tính. Con bấm “Làm lại” rồi tự bấm số 2 nhé.', en: 'The lab pressed it, so it does not count yet. Press “Reset”, then press 2 yourself.' });
      if (skipped) m = join(m, { vi: 'Con chưa đoán nên lượt ở số ' + p + ' không tính.', en: 'You did not predict, so ' + p + ' does not count.' });
      circle(r, m);
    }
    function added(r) {
      return { vi: r.p + ' chưa bị gạch, nên ' + r.p + ' là số nguyên tố. Máy vừa gạch ' + r.added.length + ' bội khác của ' + r.p + ': chúng có thêm ước ' + r.p + ', nên là hợp số.', en: r.p + ' was not crossed out, so ' + r.p + ' is prime. ' + r.added.length + ' other multiples of ' + r.p + ' were just crossed out: they also have the divisor ' + r.p + ', so they are composite.' };
    }
    /** Shows one step of the sieve: what happened, then what to do next. */
    function circle(r, m) {
      st.sieve = r.state;
      lastNew = r.added;
      var end = r.finished && model.bookRight(book) >= 2;
      if (end) done('sieve-all');
      if (!r.finished) m = join(m, { vi: 'Con bấm tiếp số nhỏ nhất chưa bị gạch.', en: 'Now press the smallest number not crossed out.' });
      else {
        var a = r.after, N = st.sieve.circled.length;
        m = join(m, { vi: 'Số nhỏ nhất còn lại là ' + a + ', mà ' + a + ' · ' + a + ' = ' + (a * a) + ' lớn hơn 100, nên mọi số còn lại đều là số nguyên tố. Từ 1 đến 100 có ' + N + ' số nguyên tố.', en: 'The smallest number left is ' + a + ', and ' + a + ' · ' + a + ' = ' + (a * a) + ' is more than 100, so every number left is prime. From 1 to 100 there are ' + N + ' primes.' });
        if (!ticked['sieve-all']) m = join(m, model.bookSpent(book)
          ? { vi: 'Cần đoán đúng ngay ở hai số. Con bấm “Làm lại” để đoán một lượt mới.', en: 'You need two numbers right first time. Press “Reset” for a new round of guesses.' }
          : { vi: 'Cần đoán đúng ngay ở hai số. Con bấm “Làm lại” để đoán tiếp số chưa đúng.', en: 'You need two numbers right first time. Press “Reset” to go on with a number you missed.' });
      }
      say(sieveMsg, m);
      drawSieve();
    }
    function info(r, k) {
      if (r.result === 'one') return { vi: '1 chỉ có một ước là 1. Số nguyên tố cần đúng hai ước, nên 1 bị gạch.', en: '1 has only one divisor, 1. A prime needs exactly two divisors, so 1 is crossed out.' };
      if (r.result === 'prime') return { vi: k + ' là số nguyên tố: chỉ có hai ước là 1 và ' + k + '.', en: k + ' is prime: its only divisors are 1 and ' + k + '.' };
      if (r.result === 'crossed') return { vi: k + ' đã bị gạch vì ' + k + ' = ' + r.by + ' · ' + (k / r.by) + '. Ngoài 1 và ' + k + ', nó còn có ước ' + r.by + ', nên là hợp số.', en: k + ' is crossed out because ' + k + ' = ' + r.by + ' · ' + (k / r.by) + '. Besides 1 and ' + k + ' it has the divisor ' + r.by + ', so it is composite.' };
      return { vi: 'Khoan đã. Con bấm số nhỏ nhất chưa bị gạch trước: số ' + r.next + '.', en: 'Wait. Press the smallest number not crossed out first: ' + r.next + '.' };
    }
    function drawSieve() {
      var s = st.sieve;
      for (var k = 1; k <= model.MAX; k++) {
        var c = cells[k], by = s.crossed[k], cls = 'mp-cell';
        if (k === 1) cls += ' is-one';
        else if (s.circled.indexOf(k) >= 0) cls += ' is-prime';
        else if (by) cls += ' is-crossed';
        if (lastNew.indexOf(k) >= 0) cls += ' is-new';
        c.className = cls;
        c.style.textDecorationColor = by ? CROSS[by] || C.muted : '';
        c.style.borderColor = by ? CROSS[by] || '' : '';
        c.setAttribute('aria-label', String(k) + (k === 1 ? ' (1)' : s.circled.indexOf(k) >= 0 ? ' ✓' : by ? ' ✗' : ''));
      }
      askBox.hidden = !st.ask;
      if (st.ask) {
        say(askText, { vi: 'Con sắp khoanh ' + st.ask + '. Số đầu tiên bị gạch thêm là số nào?', en: 'You are about to circle ' + st.ask + '. Which number will be newly crossed out first?' });
        guessBtns.forEach(function (b, i) {
          var v = model.GUESSES[st.ask][i];
          b.textContent = String(v);
          b.setAttribute('data-value', String(v));
          b.setAttribute('aria-pressed', st.picked === v ? 'true' : 'false');
          b.setAttribute('aria-disabled', st.picked === null ? 'false' : 'true');
        });
      }
      var crossedN = Object.keys(s.crossed).length;
      KL.ui.clear(sieveOut);
      sieveOut.appendChild(bi({ vi: 'Số nguyên tố đã khoanh: ' + s.circled.length, en: 'Primes circled: ' + s.circled.length }, 'span', 'wk-value'));
      sieveOut.appendChild(bi({ vi: 'Hợp số đã gạch: ' + crossedN, en: 'Composites crossed out: ' + crossedN }, 'span', 'wk-value'));
      nextBtn.disabled = model.sieveDone(s);
    }

    /* ---------- TREE pane ---------- */
    var treePane = h('div.mp-pane', { 'data-role': 'tree-pane' });
    var TW = 400, TH = 300;
    var treeSvg = S.create(TW, TH, { alt: { vi: 'Sơ đồ cây và sơ đồ cột phân tích một số ra thừa số nguyên tố', en: 'Factor tree and column method for the chosen number' }, maxWidth: 480 });
    treeSvg.setAttribute('data-role', 'tree-svg');
    var eqBox = h('div.mp-eq', { 'data-role': 'tree-eq', 'aria-live': 'polite' });
    var treeMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'tree-msg' });
    function restart() { st.seq = []; st.closed = false; st.clean = true; drawTree(); }
    var startSeg = seg({ vi: 'Số cần phân tích', en: 'Number to factorize' }, model.STARTS.map(function (v) { return { value: v, label: String(v) }; }),
      function () { return st.n; }, function (v) { st.n = v; restart(); }, 'start');
    var primeBox = h('div.wk-seg.mp-primes', { role: 'group', 'data-role': 'primes', 'aria-label': KL.i18n.plain({ vi: 'Chia cho số nguyên tố', en: 'Divide by a prime' }) });
    model.BUTTONS.forEach(function (p) {
      primeBox.appendChild(h('button.wk-btn', { type: 'button', 'data-p': String(p), onclick: function () { split(p); } }, String(p)));
    });
    function big(role, label, fn) { return h('button.wk-btn.mp-big', { type: 'button', 'data-role': role, onclick: fn }, bi(label)); }
    var closeBtn = big('tree-close', { vi: 'Cây đã xong', en: 'Tree finished' }, close);
    var undoBtn = big('tree-undo', { vi: 'Lùi một bước', en: 'Undo' }, function () { if (st.closed) st.closed = false; else st.seq.pop(); drawTree(); });
    var treeReset = big('tree-reset', { vi: 'Làm lại', en: 'Reset' }, restart);
    treePane.appendChild(h('div.mp-row', null, [startSeg]));
    treePane.appendChild(treeSvg);
    treePane.appendChild(h('div.mp-row', null, [h('div.wk-group', null, [bi({ vi: 'Chia cho số nguyên tố', en: 'Divide by a prime' }, 'span', 'wk-label'), primeBox]), closeBtn, undoBtn, treeReset]));
    treePane.appendChild(eqBox);
    treePane.appendChild(treeMsg);

    var RETRY = { vi: 'Lượt này có lần bấm nhầm nên chưa tính. Con bấm “Làm lại” để tách một lượt không nhầm.', en: 'This run had a wrong press, so it does not count. Press “Reset” and split again with no wrong press.' };
    function split(p) {
      var rest = model.grow(st.n, st.seq).rest, r = model.treeStep(rest, p);
      if (st.closed) { drawTree({ vi: 'Cây này đã xong. Con bấm “Làm lại” hoặc chọn số khác.', en: 'This tree is finished. Press “Reset” or choose another number.' }); return; }
      if (r.ok) { st.seq.push(p); drawTree(); return; }
      st.clean = false;
      if (rest % p === 0) drawTree({ vi: rest + ' là số nguyên tố, không tách được nữa.', en: rest + ' is prime and cannot be split.' });
      else drawTree({ vi: rest + ' không chia hết cho ' + p + ' (' + rest + ' : ' + p + ' dư ' + (rest % p) + ').', en: rest + ' is not divisible by ' + p + ' (' + rest + ' ÷ ' + p + ' leaves ' + (rest % p) + ').' });
    }
    /** The child says that every leaf is prime. */
    function close() {
      if (st.closed) return;
      var g = model.grow(st.n, st.seq);
      if (!g.done) { st.clean = false; drawTree({ vi: 'Chưa xong: ' + g.rest + ' còn có ước khác 1 và chính nó.', en: 'Not finished: ' + g.rest + ' has a divisor other than 1 and itself.' }); return; }
      st.closed = true;
      var flat = g.primes.concat([g.rest]), text = model.formatFactors(flat), m;
      if (!g.primes.length) m = { vi: st.n + ' là số nguyên tố, nên cây không mọc được. Dạng phân tích ra thừa số nguyên tố của ' + st.n + ' là chính nó.', en: st.n + ' is prime, so the tree cannot grow. The prime factorization of ' + st.n + ' is the number itself.' };
      else m = { vi: 'Xong! Mọi lá đều là số nguyên tố.', en: 'Done! Every leaf is prime.' };
      if (!st.clean) m = join(m, RETRY);
      else if (g.primes.length) {
        var key = flat.join(','), list = finishedTrees[st.n] || (finishedTrees[st.n] = []), again = list.length && list.indexOf(key) < 0;
        if (list.indexOf(key) < 0) list.push(key);
        if (st.n === 60) done('tree-60');
        if (list.length >= 2) done('tree-again');
        m = join(m, again ? { vi: 'Thứ tự khác mà kết quả vẫn là ' + text + '.', en: 'The order was different, yet the result is still ' + text + '.' }
          : { vi: 'Con bấm “Làm lại” và tách theo thứ tự khác xem kết quả có đổi không.', en: 'Press “Reset” and split in another order. Does the result change?' });
      }
      drawTree(m);
    }

    function node(x, y, v, open) {   // open: the number the child still has to judge, drawn without the prime / composite colour
      var prime = model.isPrime(v);
      treeSvg.appendChild(el('circle', { cx: x, cy: y, r: 21, fill: open ? '#ffffff' : prime ? '#dcfce7' : '#ffedd5', stroke: open ? C.purple : (prime ? C.green : C.orange), 'stroke-width': open ? 4 : 3, 'stroke-dasharray': open ? '7 4' : null, 'data-role': 'node', 'data-v': String(v), 'data-open': open ? 'yes' : null }));
      label(x, y + 8, String(v), open ? C.ink : prime ? '#14532d' : '#9a3412', 22);
    }
    function line(x1, y1, x2, y2, color, w) { treeSvg.appendChild(el('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: color || C.muted, 'stroke-width': w || 3, 'stroke-linecap': 'round' })); }
    function label(x, y, s, color, size, anchor) { treeSvg.appendChild(el('text', { x: x, y: y, 'text-anchor': anchor || 'middle', 'font-size': size || 23, 'font-weight': 800, fill: color || C.ink, text: s })); }

    function drawTree(note) {
      var g = model.grow(st.n, st.seq);
      S.clear(treeSvg);
      treeSvg.appendChild(el('rect', { x: 0, y: 0, width: TW, height: TH, rx: 16, fill: '#f8fafc' }));
      // factor tree (each split: prime leaf down-left, quotient down-right)
      var x = 58, y = 30, DY = 60;
      for (var i = 0; i < g.primes.length; i++) {
        var lx = x - 34, rx = x + 46, ny = y + DY;
        line(x, y + 21, lx, ny - 21); line(x, y + 21, rx, ny - 21);
        label((lx + rx) / 2, ny + 8, '·', C.muted, 28);
        node(x, y, g.rows[i][0], false);
        node(lx, ny, g.primes[i], false);
        x = rx; y = ny;
      }
      node(x, y, g.rest, !st.closed);
      // column method
      var cx = 336, rowH = 46, top = 34;
      var rows = st.closed ? g.rows : g.primes.map(function (p, j) { return [g.rows[j][0], p]; }).concat([[g.rest, '?']]);
      line(cx, 12, cx, top + (rows.length - 1) * rowH + 10, C.ink, 3);
      rows.forEach(function (rw, j) {
        var yy = top + j * rowH + 8;
        label(cx - 12, yy, String(rw[0]), C.ink, 24, 'end');
        if (rw[1] != null) label(cx + 14, yy, String(rw[1]), rw[1] === '?' ? C.purple : '#15803d', 24, 'start');
      });
      // equation and message
      var flat = g.primes.concat([g.rest]), eq = st.n + ' = ' + (g.primes.length || st.closed ? flat.join(' · ') : '?');
      if (st.closed && model.formatFactors(flat) !== flat.join(' · ')) eq += ' = ' + model.formatFactors(flat);
      eqBox.textContent = eq;
      say(treeMsg, note || (g.primes.length
        ? { vi: 'Con xét số ' + g.rest + ': còn tách được thì chọn một số nguyên tố, không thì bấm “Cây đã xong”.', en: 'Look at ' + g.rest + ': if it can still be split, choose a prime; if not, press “Tree finished”.' }
        : { vi: 'Con chọn một số nguyên tố mà ' + st.n + ' chia hết. Nếu ' + st.n + ' không tách được thì bấm “Cây đã xong”.', en: 'Choose a prime that divides ' + st.n + '. If ' + st.n + ' cannot be split, press “Tree finished”.' }));
    }

    root0.appendChild(sievePane);
    root0.appendChild(treePane);
    function showView() { sievePane.hidden = st.view !== 'sieve'; treePane.hidden = st.view !== 'tree'; if (st.view === 'sieve') drawSieve(); else drawTree(); }
    say(sieveMsg, START);
    showView();
    return { destroy: function () {} };
  }
  primeLab.model = model;

  KL.registerWidget('m6-primes/prime-lab', primeLab);
})(typeof window !== 'undefined' ? window : globalThis);
