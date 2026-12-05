/* [Opus] m6-primes widgets: "prime-lab" = two views.
 *   "Sàng số" (sieve): a 1–100 board of big buttons. 1 is already crossed out (neither prime nor composite).
 *     The child presses the smallest number not crossed out yet: it is circled (prime) and all its other
 *     multiples are crossed out (composite). After 7, every number left is prime (11 · 11 = 121 > 100).
 *   "Cây thừa số" (factor tree): the child picks a start number and presses prime divisors 2, 3, 5, 7.
 *     Each press splits the current composite into prime × quotient; the tree grows until every leaf is prime.
 *     The column method (sơ đồ cột) is drawn next to the tree from the same steps.
 * Pure model (no DOM) is exposed as KL.widgets['m6-primes/prime-lab'].model for unit tests.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };

  var model = {
    MAX: 100,
    STARTS: [24, 36, 60, 72, 90, 100, 105, 97],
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
    var st = { view: 'sieve', sieve: model.sieveStart(model.MAX), n: 60, seq: [] };
    var finishedTrees = {};
    KL.ui.addStyle('m6-primes',
      '.mp-lab .wk-btn.mp-big{min-height:48px;font-size:1rem;padding:.4rem 1rem}.mp-pane[hidden]{display:none}' +
      '.mp-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;align-items:flex-end;margin-top:.6rem}' +
      '.mp-grid{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:4px;max-width:560px;margin:.4rem 0}' +
      '.mp-cell{min-height:42px;padding:0;font:800 1rem/1 inherit;font-family:inherit;border-radius:10px;border:2px solid #cbd5e1;background:#ffffff;color:#1e293b;cursor:pointer}' +
      '.mp-cell.is-prime{border:3px solid #16a34a;background:#dcfce7;color:#14532d;border-radius:999px}' +
      '.mp-cell.is-crossed{background:#f1f5f9;color:#94a3b8;text-decoration:line-through;text-decoration-thickness:3px}' +
      '.mp-cell.is-one{background:#e2e8f0;color:#64748b;text-decoration:line-through;text-decoration-thickness:3px;text-decoration-color:#64748b}' +
      '.mp-cell.is-new{box-shadow:0 0 0 3px #fde68a inset}' +
      '.mp-primes .wk-btn{min-width:56px;min-height:52px;font-size:1.25rem;font-weight:800}' +
      '.mp-eq{font-weight:800;font-size:1.2rem;margin-top:.5rem;min-height:1.6rem}');

    var root0 = h('div.mp-lab');
    host.appendChild(root0);

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); } }, bi(typeof o.label === 'string' ? { vi: o.label, en: o.label } : o.label)));
        });
      }
      draw();
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }

    root0.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn chế độ', en: 'Mode' }, [
      { value: 'sieve', label: { vi: 'Sàng số', en: 'Number sieve' } },
      { value: 'tree', label: { vi: 'Cây thừa số', en: 'Factor tree' } }
    ], function () { return st.view; }, function (v) { st.view = v; showView(); }, 'view')]));

    /* ---------- SIEVE pane ---------- */
    var sievePane = h('div.mp-pane');
    var grid = h('div.mp-grid', { role: 'group', 'data-role': 'sieve-grid', 'aria-label': KL.i18n.plain({ vi: 'Bảng số từ 1 đến 100', en: 'Number board from 1 to 100' }) });
    var cells = [];
    for (var n = 1; n <= model.MAX; n++) {
      (function (k) {
        var b = h('button.mp-cell', { type: 'button', 'data-n': String(k), onclick: function () { press(k); } }, String(k));
        cells[k] = b; grid.appendChild(b);
      })(n);
    }
    var sieveOut = h('div.wk-readout', { 'data-role': 'sieve-out' });
    var sieveMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'sieve-msg' });
    var nextBtn = h('button.wk-btn.mp-big', { type: 'button', 'data-role': 'sieve-next', onclick: function () { var nx = model.sieveNext(st.sieve); if (nx) press(nx); } }, bi({ vi: 'Gạch tiếp giúp con', en: 'Do the next step' }));
    var sieveReset = h('button.wk-btn.mp-big', { type: 'button', 'data-role': 'sieve-reset', onclick: function () { st.sieve = model.sieveStart(model.MAX); lastNew = []; msgSieve(null); drawSieve(); } }, bi({ vi: 'Làm lại', en: 'Reset' }));
    sievePane.appendChild(grid);
    sievePane.appendChild(h('div.mp-row', null, [nextBtn, sieveReset]));
    sievePane.appendChild(sieveOut);
    sievePane.appendChild(sieveMsg);
    var lastNew = [];

    function press(k) {
      var r = model.sieveClick(st.sieve, k);
      st.sieve = r.state;
      lastNew = r.result === 'circle' ? r.added : [];
      msgSieve(r, k);
      drawSieve();
      if (st.sieve.circled.indexOf(2) >= 0) ctx.done('sieve-2');
      if (model.sieveDone(st.sieve)) ctx.done('sieve-all');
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
      var crossedN = Object.keys(s.crossed).length;
      KL.ui.clear(sieveOut);
      sieveOut.appendChild(bi({ vi: 'Số nguyên tố đã khoanh: ' + s.circled.length, en: 'Primes circled: ' + s.circled.length }, 'span', 'wk-value'));
      sieveOut.appendChild(bi({ vi: 'Hợp số đã gạch: ' + crossedN, en: 'Composites crossed out: ' + crossedN }, 'span', 'wk-value'));
      nextBtn.disabled = model.sieveDone(s);
    }
    function msgSieve(r, k) {
      var m;
      if (!r) m = { vi: 'Số 1 đã bị gạch: 1 chỉ có một ước nên không là số nguyên tố, cũng không là hợp số. Con bấm số nhỏ nhất chưa bị gạch.', en: '1 is already crossed out: it has only one divisor, so it is neither prime nor composite. Press the smallest number not crossed out.' };
      else if (r.result === 'one') m = { vi: '1 chỉ có một ước là 1. Số nguyên tố cần đúng hai ước, nên 1 bị gạch.', en: '1 has only one divisor, 1. A prime needs exactly two divisors, so 1 is crossed out.' };
      else if (r.result === 'prime') m = { vi: k + ' là số nguyên tố: chỉ có hai ước là 1 và ' + k + '.', en: k + ' is prime: its only divisors are 1 and ' + k + '.' };
      else if (r.result === 'crossed') m = { vi: k + ' đã bị gạch vì ' + k + ' = ' + r.by + ' · ' + (k / r.by) + '. Ngoài 1 và ' + k + ', nó còn có ước ' + r.by + ', nên là hợp số.', en: k + ' is crossed out because ' + k + ' = ' + r.by + ' · ' + (k / r.by) + '. Besides 1 and ' + k + ' it has the divisor ' + r.by + ', so it is composite.' };
      else if (r.result === 'not-next') m = { vi: 'Khoan đã. Con bấm số nhỏ nhất chưa bị gạch trước: số ' + r.next + '.', en: 'Wait. Press the smallest number not crossed out first: ' + r.next + '.' };
      else if (r.finished) m = { vi: 'Đã gạch các bội khác của ' + r.p + '. Số nhỏ nhất còn lại là ' + r.after + ', mà ' + r.after + ' · ' + r.after + ' = ' + (r.after * r.after) + ' lớn hơn 100. Vậy mọi số còn lại đều là số nguyên tố. Từ 1 đến 100 có ' + st.sieve.circled.length + ' số nguyên tố.', en: 'The other multiples of ' + r.p + ' are crossed out. The smallest number left is ' + r.after + ', and ' + r.after + ' · ' + r.after + ' = ' + (r.after * r.after) + ' is more than 100. So every number left is prime. From 1 to 100 there are ' + st.sieve.circled.length + ' primes.' };
      else m = { vi: r.p + ' chưa bị gạch, nên ' + r.p + ' là số nguyên tố. Máy vừa gạch ' + r.added.length + ' bội khác của ' + r.p + ': chúng có thêm ước ' + r.p + ', nên là hợp số. Bấm tiếp số nhỏ nhất chưa bị gạch.', en: r.p + ' was not crossed out, so ' + r.p + ' is prime. ' + r.added.length + ' other multiples of ' + r.p + ' were just crossed out: they also have the divisor ' + r.p + ', so they are composite. Press the next smallest number not crossed out.' };
      KL.ui.clear(sieveMsg).appendChild(bi(m));
    }

    /* ---------- TREE pane ---------- */
    var treePane = h('div.mp-pane');
    var TW = 480, TH = 340;
    var treeSvg = S.create(TW, TH, { alt: { vi: 'Sơ đồ cây và sơ đồ cột phân tích một số ra thừa số nguyên tố', en: 'Factor tree and column method for the chosen number' }, maxWidth: 520 });
    var eqBox = h('div.mp-eq', { 'data-role': 'tree-eq', 'aria-live': 'polite' });
    var treeMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'tree-msg' });
    var startSeg = seg({ vi: 'Số cần phân tích', en: 'Number to factorize' }, model.STARTS.map(function (v) { return { value: v, label: String(v) }; }),
      function () { return st.n; }, function (v) { st.n = v; st.seq = []; treeNote = null; drawTree(); }, 'start');
    var primeBox = h('div.wk-seg.mp-primes', { role: 'group', 'data-role': 'primes' });
    model.BUTTONS.forEach(function (p) {
      primeBox.appendChild(h('button.wk-btn', { type: 'button', 'data-p': String(p), onclick: function () { split(p); } }, String(p)));
    });
    var undoBtn = h('button.wk-btn.mp-big', { type: 'button', 'data-role': 'tree-undo', onclick: function () { st.seq.pop(); treeNote = null; drawTree(); } }, bi({ vi: 'Lùi một bước', en: 'Undo' }));
    var treeReset = h('button.wk-btn.mp-big', { type: 'button', 'data-role': 'tree-reset', onclick: function () { st.seq = []; treeNote = null; drawTree(); } }, bi({ vi: 'Làm lại', en: 'Reset' }));
    treePane.appendChild(h('div.mp-row', null, [startSeg]));
    treePane.appendChild(treeSvg);
    treePane.appendChild(h('div.mp-row', null, [h('div.wk-group', null, [bi({ vi: 'Chia cho số nguyên tố', en: 'Divide by a prime' }, 'span', 'wk-label'), primeBox]), undoBtn, treeReset]));
    treePane.appendChild(eqBox);
    treePane.appendChild(treeMsg);
    var treeNote = null;

    function split(p) {
      var g = model.grow(st.n, st.seq);
      var r = model.treeStep(g.rest, p);
      if (!r.ok) {
        if (r.reason === 'leaf') treeNote = { vi: 'Cây đã xong: ' + g.rest + ' là số nguyên tố, không tách được nữa.', en: 'The tree is finished: ' + g.rest + ' is prime and cannot be split.' };
        else treeNote = { vi: g.rest + ' không chia hết cho ' + p + ' (' + g.rest + ' : ' + p + ' dư ' + r.rem + '). Con thử số nguyên tố khác.', en: g.rest + ' is not divisible by ' + p + ' (' + g.rest + ' ÷ ' + p + ' leaves ' + r.rem + '). Try another prime.' };
        drawTree(true);
        return;
      }
      st.seq.push(p);
      treeNote = null;
      drawTree();
      var g2 = model.grow(st.n, st.seq);
      if (g2.done) {
        var key = g2.primes.join(','), list = finishedTrees[st.n] || (finishedTrees[st.n] = []);
        if (list.indexOf(key) < 0) list.push(key);
        if (st.n === 60) ctx.done('tree-60');
        if (list.length >= 2) ctx.done('tree-again');
      }
    }

    function node(x, y, v, active) {
      var prime = model.isPrime(v);
      treeSvg.appendChild(el('circle', { cx: x, cy: y, r: 23, fill: prime ? '#dcfce7' : '#ffedd5', stroke: active ? C.purple : (prime ? C.green : C.orange), 'stroke-width': active ? 5 : 3, 'stroke-dasharray': active ? '7 4' : null, 'data-role': 'node', 'data-v': String(v) }));
      treeSvg.appendChild(el('text', { x: x, y: y + 8, 'text-anchor': 'middle', 'font-size': String(v).length > 2 ? 19 : 22, 'font-weight': 800, fill: prime ? '#14532d' : '#9a3412', text: String(v) }));
    }
    function line(x1, y1, x2, y2, color, w) { treeSvg.appendChild(el('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: color || C.muted, 'stroke-width': w || 3, 'stroke-linecap': 'round' })); }
    function label(x, y, s, color, size, anchor) { treeSvg.appendChild(el('text', { x: x, y: y, 'text-anchor': anchor || 'middle', 'font-size': size || 22, 'font-weight': 800, fill: color || C.ink, text: s })); }

    function drawTree(keepNote) {
      var g = model.grow(st.n, st.seq);
      S.clear(treeSvg);
      treeSvg.appendChild(el('rect', { x: 0, y: 0, width: TW, height: TH, rx: 16, fill: '#f8fafc' }));
      // factor tree (each split: prime leaf down-left, quotient down-right)
      var x = 76, y = 36, DY = 64;
      for (var i = 0; i < g.primes.length; i++) {
        var lx = x - 44, rx = x + 54, ny = y + DY;
        line(x, y + 22, lx, ny - 22); line(x, y + 22, rx, ny - 22);
        label((lx + rx) / 2, ny + 7, '×', C.muted, 20);
        node(x, y, i === 0 ? st.n : g.rows[i][0], false);
        node(lx, ny, g.primes[i], false);
        x = rx; y = ny;
      }
      node(x, y, g.rest, !g.done && g.rest > 1);
      // column method
      var cx = 380, rowH = 54, top = 40;
      var rows = g.done ? g.rows : g.rows.concat([[g.rest, '?']]);
      line(cx, top - 26, cx, top + (rows.length - 1) * rowH + 12, C.ink, 3);
      rows.forEach(function (rw, j) {
        var yy = top + j * rowH;
        label(cx - 14, yy + 8, String(rw[0]), C.ink, 24, 'end');
        if (rw[1] === '?') label(cx + 16, yy + 8, '?', C.purple, 24, 'start');
        else if (rw[1] != null) label(cx + 16, yy + 8, String(rw[1]), '#15803d', 24, 'start');
      });
      // equation and message
      var flat = g.primes.concat(g.done ? [g.rest] : []);
      var eq;
      if (model.isPrime(st.n)) eq = st.n + ' = ' + st.n;
      else if (!g.primes.length) eq = st.n + ' = ?';
      else if (!g.done) eq = st.n + ' = ' + g.primes.join(' · ') + ' · ' + g.rest;
      else {
        eq = st.n + ' = ' + flat.join(' · ');
        var compact = model.formatFactors(flat);
        if (compact !== flat.join(' · ')) eq += ' = ' + compact;
      }
      eqBox.textContent = eq;
      if (keepNote && treeNote) { KL.ui.clear(treeMsg).appendChild(bi(treeNote)); return; }
      var m;
      if (model.isPrime(st.n)) m = { vi: st.n + ' là số nguyên tố, nên cây không mọc được. Dạng phân tích ra thừa số nguyên tố của ' + st.n + ' là chính nó.', en: st.n + ' is prime, so the tree cannot grow. The prime factorization of ' + st.n + ' is the number itself.' };
      else if (!g.primes.length) m = { vi: 'Số ' + st.n + ' có viền nét đứt là hợp số. Con bấm một số nguyên tố mà ' + st.n + ' chia hết.', en: 'The dashed ' + st.n + ' is composite. Press a prime that divides ' + st.n + '.' };
      else if (!g.done) m = { vi: g.rest + ' vẫn là hợp số (viền nét đứt), nên còn tách được. Con chọn tiếp một số nguyên tố.', en: g.rest + ' is still composite (dashed border), so it can be split again. Pick another prime.' };
      else m = { vi: 'Xong! Mọi lá đều là số nguyên tố. Thử lại với thứ tự số chia khác: kết quả vẫn là ' + model.formatFactors(flat) + '.', en: 'Done! Every leaf is prime. Try again with the primes in another order: the result is still ' + model.formatFactors(flat) + '.' };
      KL.ui.clear(treeMsg).appendChild(bi(m));
    }

    root0.appendChild(sievePane);
    root0.appendChild(treePane);
    function showView() { sievePane.hidden = st.view !== 'sieve'; treePane.hidden = st.view !== 'tree'; if (st.view === 'sieve') drawSieve(); else drawTree(); }
    msgSieve(null);
    showView();
    return { destroy: function () {} };
  }
  primeLab.model = model;

  KL.registerWidget('m6-primes/prime-lab', primeLab);
})(typeof window !== 'undefined' ? window : globalThis);
