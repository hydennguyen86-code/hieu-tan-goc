/* [Opus] m6-percent widgets.
 *
 * "m6-percent/percent-lab" has two modes, all buttons (no dragging):
 *   - "Lưới trăm ô" (grid): the child sets a percent m (0–100, buttons −10, −1, +1, +10) and a number a.
 *     A 10 × 10 grid shades exactly m cells, row by row. The child predicts whether m% of a is less than, equal to or
 *     more than half of a; only then the lab prints a : 100 and a · m/100.
 *   - "Giảm giá" (sale): the child picks a list price and a percent off and predicts the amount left to pay. With
 *     "Tăng lại m%" the child predicts the final price against the old one. Before the check only the old price is drawn;
 *     after it the bars are drawn to scale next to a dashed line at the old price.
 * Only the first check of a case counts; a missed case opens again after another case was right first time.
 * Pure model (no DOM) is exposed as KL.widgets['m6-percent/percent-lab'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function num(x) { return typeof x === 'number' && isFinite(x); }
  function isInt(x) { return num(x) && Math.floor(x) === x; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  /** Removes floating-point dust: 0.1 + 0.2 -> 0.3, 80 * 25 / 100 -> 20. */
  function clean(x) { return Math.round(x * 1e9) / 1e9; }

  /** Units of the same kind share a `kind`; `f` is the size in the base unit (m, kg, l). */
  var UNITS = {
    mm: { kind: 'length', f: 0.001 }, cm: { kind: 'length', f: 0.01 }, dm: { kind: 'length', f: 0.1 }, m: { kind: 'length', f: 1 }, km: { kind: 'length', f: 1000 },
    g: { kind: 'mass', f: 0.001 }, kg: { kind: 'mass', f: 1 }, 'tạ': { kind: 'mass', f: 100 }, 'tấn': { kind: 'mass', f: 1000 },
    ml: { kind: 'volume', f: 0.001 }, l: { kind: 'volume', f: 1 }
  };

  var model = {
    WHOLES: [60, 100, 120],
    PRICES: [70000, 90000, 100000],
    OFFS: [10, 20, 25, 50],
    UNITS: UNITS,
    clean: clean,
    /** Ratio of a to b: the quotient a : b. null when b = 0 (no ratio). */
    ratio: function (a, b) { return num(a) && num(b) && b !== 0 ? clean(a / b) : null; },
    /** Whole numbers a : b in lowest terms, [n, d] with d > 0; null if b = 0 or not whole numbers. */
    simplest: function (a, b) {
      if (!isInt(a) || !isInt(b) || b === 0) return null;
      if (b < 0) { a = -a; b = -b; }
      var g = gcd(a, b) || 1;
      return [a / g, b / g];
    },
    /** value in unit `from` expressed in unit `to`; null if the units are unknown or of different kinds. */
    convert: function (value, from, to) {
      var u = UNITS[from], v = UNITS[to];
      if (!num(value) || !u || !v || u.kind !== v.kind) return null;
      return clean(value * u.f / v.f);
    },
    /** Ratio of a (unit ua) to b (unit ub): b is first changed to unit ua. { a, b, value } or null. */
    ratioUnits: function (a, ua, b, ub) {
      var bb = model.convert(b, ub, ua);
      if (bb == null) return null;
      var value = model.ratio(a, bb);
      return value == null ? null : { a: a, b: bb, value: value };
    },
    /** Percentage of a out of b: a/b · 100 (the number before the % sign). null when b = 0. */
    asPercent: function (a, b) { return num(a) && num(b) && b !== 0 ? clean(a * 100 / b) : null; },
    /** m% of b: b · m/100 (SGK Bài toán 1). */
    percentOf: function (m, b) { return num(m) && num(b) ? clean(b * m / 100) : null; },
    /** The number whose m% is `part`: part : m/100 (SGK Bài toán 2). null when m = 0. */
    whole: function (part, m) { return num(part) && num(m) && m !== 0 ? clean(part * 100 / m) : null; },
    /** m% off a price: { off, now }. */
    discount: function (price, m) {
      var off = model.percentOf(m, price);
      return off == null ? null : { off: off, now: clean(price - off) };
    },
    /** m% on top of a price: { up, now }. */
    increase: function (price, m) {
      var up = model.percentOf(m, price);
      return up == null ? null : { up: up, now: clean(price + up) };
    },
    /** m% off and then m% back on: { off, down, up, final, gap } where gap = price − final (> 0 for 0 < m < 100). */
    downUp: function (price, m) {
      var d = model.discount(price, m);
      if (!d) return null;
      var u = model.increase(d.now, m);
      return { off: d.off, down: d.now, up: u.up, final: u.now, gap: clean(price - u.now) };
    },
    /** How many cells of the 10 × 10 grid are shaded for m%: m rounded, kept in 0..100. */
    gridCells: function (m) { return num(m) ? Math.max(0, Math.min(100, Math.round(m))) : 0; },
    /** m% of a against half of a: 'lt', 'eq' or 'gt'. */
    vsHalf: function (m) { return m < 50 ? 'lt' : (m > 50 ? 'gt' : 'eq'); },
    /** The guesses of a case, in button order; the right one stands at another place from case to case. */
    gridGuesses: function (m, a) {
      var PLACE = { '25:100': 1, '70:60': 2, '25:60': 0 }, key = m + ':' + a, right = model.vsHalf(m);
      var list = ['gt', 'lt', 'eq'].filter(function (g) { return g !== right; });
      list.splice(key in PLACE ? PLACE[key] : (m + a / 20) % 3, 0, right);
      return list;
    },
    /** Three amounts: the price left, and two taken from usual mistakes (the amount off, the price plus it, "m% is m thousand"). */
    saleGuesses: function (price, m) {
      var PLACE = { '100000:20': 1, '90000:50': 2 }, key = price + ':' + m, d = model.discount(price, m), wrong = [];
      [d.off, price + d.off, price - m * 1000, price - d.off / 2].forEach(function (x) { if (wrong.length < 2 && x > 0 && x !== d.now && wrong.indexOf(x) < 0) wrong.push(x); });
      wrong.sort(function (x, y) { return x - y; });
      wrong.splice(key in PLACE ? PLACE[key] : (price / 10000 + m / 5) % 3, 0, d.now);
      return wrong;
    },
    backGuesses: function (price, m) {
      var PLACE = { '100000:20': 0, '90000:50': 2 }, key = price + ':' + m;
      return [['lt', 'eq', 'gt'], ['gt', 'lt', 'eq'], ['eq', 'gt', 'lt']][key in PLACE ? PLACE[key] : (price / 10000 + m / 5 + 1) % 3];
    },
    /** First predictions: only the first check of a case counts. `total` = how many cases there are. */
    book: function (total) { return { state: {}, guess: {}, again: {}, total: total }; },
    bookOpen: function (b, key) { return !b.state[key]; },
    /** Notes the first prediction (null: the result was seen without one). A right one opens the other missed cases again. */
    bookPut: function (b, key, guess, ok) {
      if (b.state[key]) return false;
      b.state[key] = ok ? 'right' : 'used'; b.guess[key] = guess;
      if (ok) model.bookReopen(b);
      return true;
    },
    bookReopen: function (b) { Object.keys(b.state).forEach(function (k) { if (b.state[k] === 'used') { delete b.state[k]; delete b.guess[k]; b.again[k] = true; } }); },
    /** When no case is left to predict, the missed ones open again, so there is always a way on. */
    bookFree: function (b) { if (Object.keys(b.state).length >= b.total) model.bookReopen(b); },
    /** SGK style number: groups of three split by a space, decimal comma in Vietnamese, point in English. */
    fmt: function (n, lang) {
      if (!num(n)) return '';
      n = clean(n);
      var neg = n < 0, s = String(Math.abs(n)), parts = s.split('.');
      var int = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
      return (neg ? '−' : '') + int + (parts[1] ? (lang === 'en' ? '.' : ',') + parts[1] : '');
    }
  };

  var BLUE = '#2563eb', DBLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626', ORANGE = '#ea580c', DORANGE = '#c2410c', PURPLE = '#7c3aed';

  function percentLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors, f = model.fmt;
    var st = { mode: 'grid', m: 10, whole: 100, price: 70000, off: 10, raised: false, pick: null, note: null };   // pick: chosen, not checked yet
    var books = { grid: model.book(model.WHOLES.length * 101), sale: model.book(model.PRICES.length * model.OFFS.length), back: model.book(model.PRICES.length * model.OFFS.length) };
    KL.ui.addStyle('m6-percent', '.pc-lab .wk-btn,.pc-lab .wk-seg button{min-height:46px;min-width:46px}.pc-lab [hidden]{display:none}' +
      '.pc-lab svg{display:block;width:100%;max-width:560px;height:auto}.pc-lab .wk-value{display:block}' +
      '.pc-lab .wk-btn[aria-pressed="true"]{background:#dbeafe;border-color:#2563eb}' +
      '.pc-row{display:flex;flex-wrap:wrap;gap:.6rem 1.2rem;align-items:flex-end;margin-top:.6rem}' +
      '.pc-step{display:flex;align-items:center;gap:.35rem}.pc-num{min-width:3.4rem;text-align:center;font-weight:800;font-size:1.35rem}' +
      '.pc-ask{margin-top:.6rem;padding:.6rem .8rem;border-radius:12px;border:2px solid #c2410c;background:#fff7ed;color:#1e293b}.pc-ask .wk-label{color:#1e293b}' +
      '.pc-ask .wk-btn{margin-top:.5rem}.pc-ask button[aria-disabled="true"]{cursor:default}.pc-ask button[aria-disabled="true"]:not([aria-pressed="true"]){opacity:.5}');

    var root0 = h('div.pc-lab');
    host.appendChild(root0);

    function two(vi, en) { return { vi: vi, en: en }; }
    function join() {
      var a = Array.prototype.filter.call(arguments, Boolean);
      return two(a.map(function (m) { return m.vi; }).join(' '), a.map(function (m) { return m.en; }).join(' '));
    }
    /** A row of choices; the buttons stay the same elements, so the keyboard focus is kept. */
    function seg(label, options, get, set, role) {
      var list = options.map(function (o) {
        return h('button', { type: 'button', 'data-value': String(o.value), onclick: function () { if (get() !== o.value) set(o.value); } }, typeof o.label === 'string' ? o.label : bi(o.label));
      });
      var box = h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': KL.i18n.plain(label) }, list);
      return { node: h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]), draw: function () {
        list.forEach(function (b, i) { b.setAttribute('aria-pressed', get() === options[i].value ? 'true' : 'false'); });
      } };
    }
    /** The prediction box of a pane: a title, three guesses and the check button. */
    function ask(role) {
      var title = h('div.wk-label'), box = h('div.wk-seg', { role: 'group', 'data-role': role + '-guess' });
      var list = [0, 1, 2].map(function () {
        var b = h('button', { type: 'button', onclick: function () {
          if (b.getAttribute('aria-disabled') === 'true') return;
          st.pick = b.getAttribute('data-value'); st.note = null; update();
        } });
        box.appendChild(b);
        return b;
      });
      var go = h('button.wk-btn', { type: 'button', 'data-role': role + '-check', onclick: function () { if (go.getAttribute('aria-disabled') !== 'true') check(); } },
        bi(two('Kiểm tra dự đoán', 'Check prediction')));
      return { node: h('div.pc-ask', { 'data-role': role + '-ask' }, [title, box, go]), draw: function (c, open) {
        var chosen = open ? st.pick : c.book.guess[c.key], label = c.title;
        KL.ui.clear(title).appendChild(bi(label));
        box.setAttribute('aria-label', KL.i18n.plain(label));
        list.forEach(function (b, i) {
          KL.ui.clear(b).appendChild(bi(c.word(c.guesses[i])));
          b.setAttribute('data-value', c.guesses[i]);
          b.setAttribute('aria-pressed', chosen === c.guesses[i] ? 'true' : 'false');
          b.setAttribute('aria-disabled', open ? 'false' : 'true');
        });
        go.setAttribute('aria-disabled', open ? 'false' : 'true');
      } };
    }

    var modeSeg = seg(two('Chọn việc', 'Mode'), [
      { value: 'grid', label: two('Lưới trăm ô', 'Hundred grid') },
      { value: 'sale', label: two('Giảm giá', 'Discount') }
    ], function () { return st.mode; }, function (v) { move(function () { st.mode = v; }); }, 'mode');
    root0.appendChild(h('div.wk-controls', null, [modeSeg.node]));

    /* ---------- the case on screen ---------- */
    var HALF = { lt: two('ít hơn', 'less'), eq: two('bằng', 'equal'), gt: two('nhiều hơn', 'more') };
    var OLD = { lt: two('thấp hơn', 'lower'), eq: two('bằng', 'equal'), gt: two('cao hơn', 'higher') };
    function dong(n) { return two(f(+n, 'vi') + ' đồng', f(+n, 'en') + ' dong'); }
    function now() {
      if (st.mode === 'grid') {
        return { kind: 'grid', book: books.grid, key: st.m + ':' + st.whole, right: model.vsHalf(st.m), guesses: model.gridGuesses(st.m, st.whole), word: function (g) { return HALF[g]; },
          title: two(st.m + '% của ' + st.whole + ' so với một nửa của ' + st.whole + ':', st.m + '% of ' + st.whole + ' compared with half of ' + st.whole + ':') };
      }
      var key = st.price + ':' + st.off, P = f(st.price, 'vi');
      if (st.raised) {
        return { kind: 'back', book: books.back, key: key, right: 'lt', guesses: model.backGuesses(st.price, st.off), word: function (g) { return OLD[g]; },
          title: two('Giảm ' + st.off + '% rồi tăng lại ' + st.off + '%, giá cuối so với giá cũ:', st.off + '% off, then back up ' + st.off + '%: the final price compared with the old price:') };
      }
      return { kind: 'sale', book: books.sale, key: key, right: String(model.discount(st.price, st.off).now), guesses: model.saleGuesses(st.price, st.off).map(String), word: dong,
        title: two('Giá ' + P + ' đồng, giảm ' + st.off + '% của giá đó. Còn phải trả:', 'Price ' + P + ' dong, ' + st.off + '% of it off. Left to pay:') };
    }
    /** Every change of numbers or mode: a guess chosen but not checked is dropped; the books keep every first prediction. */
    function move(change) { change(); st.pick = null; st.note = null; model.bookFree(books.grid); model.bookFree(books.sale); model.bookFree(books.back); update(); }
    function check() {
      var c = now();
      if (st.pick === null) { st.note = two('Con chọn một dự đoán trước, rồi bấm Kiểm tra dự đoán.', 'Choose a prediction first, then press Check prediction.'); update(); return; }
      var ok = st.pick === c.right;
      model.bookPut(c.book, c.key, st.pick, ok);
      if (ok && c.kind === 'grid' && st.m === 25 && st.whole === 100) ctx.done('grid');
      if (ok && c.kind === 'grid' && st.m === 25 && st.whole === 60) ctx.done('of');
      if (ok && c.kind !== 'grid' && st.price === 100000 && st.off === 20) ctx.done(c.kind);
      st.pick = null; st.note = null; update();
    }

    /* ---------- words ---------- */
    var OTHER = two('Con thử một trường hợp khác rồi hãy quay lại.', 'Try another case, then come back.');
    function verdict(c) {
      var g = c.book.guess[c.key];
      if (c.book.state[c.key] === 'right') return two('Dự đoán của con đúng.', 'Your prediction is right.');
      if (g === null) return join(two('Con đã xem kết quả của trường hợp này trước khi đoán nên nó không tính.', 'You saw the result of this case before predicting, so it does not count.'), OTHER);
      return join(two('Con đoán ' + c.word(g).vi + ', kết quả là ' + c.word(c.right).vi + '.', 'You predicted ' + c.word(g).en + '; the result is ' + c.word(c.right).en + '.'), OTHER);
    }
    function askLine(c) {
      return join(c.book.again[c.key] && two('Con được thử lại trường hợp này.', 'You can try this case again.'),
        two('Con chọn một dự đoán rồi bấm Kiểm tra dự đoán.', 'Choose a prediction, then press Check prediction.'));
    }
    function say(box, c, open, fact) { KL.ui.clear(box).appendChild(bi(st.note || (open ? askLine(c) : join(verdict(c), fact())))); }

    /* ---------- GRID pane ---------- */
    var gPane = h('div.pc-pane');
    var gSvg = S.create(400, 240, { alt: two('Lưới 10 × 10 ô, tô số ô bằng số phần trăm', 'A 10 × 10 grid with as many cells shaded as the percent'), maxWidth: 560 });
    var gAsk = ask('grid');
    var gOut = h('div.wk-readout', { 'data-role': 'grid-out' });
    var gMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'grid-msg' });
    var mVal = h('span.pc-num', { 'data-role': 'm-val', style: 'color:' + DBLUE }, st.m + '%');
    function stepBtn(k) {
      return h('button.wk-btn', { type: 'button', 'data-role': 'm-' + (k > 0 ? 'plus' : 'minus') + Math.abs(k), 'aria-label': (k > 0 ? '+' : '−') + Math.abs(k) + '%',
        onclick: function () { var v = Math.max(0, Math.min(100, st.m + k)); if (v !== st.m) move(function () { st.m = v; }); } }, (k > 0 ? '+' : '−') + Math.abs(k));
    }
    var wholeSeg = seg(two('Số a', 'Number a'), model.WHOLES.map(function (w) { return { value: w, label: f(w, 'vi') }; }),
      function () { return st.whole; }, function (v) { move(function () { st.whole = v; }); }, 'whole');
    gPane.appendChild(gSvg);
    gPane.appendChild(h('div.pc-row', null, [
      h('div.wk-group', null, [bi(two('Phần trăm m', 'Percent m'), 'span', 'wk-label'), h('div.pc-step', null, [stepBtn(-10), stepBtn(-1), mVal, stepBtn(1), stepBtn(10)])]),
      wholeSeg.node]));
    [gAsk.node, gMsg, gOut].forEach(function (n) { gPane.appendChild(n); });

    function value(role, m, color) { return h('span.wk-value', { 'data-role': role, style: 'border-left:6px solid ' + color }, bi(m)); }

    function drawGrid(c, open) {
      var k = model.gridCells(st.m), X = 14, Y = 15, CELL = 21;
      S.clear(gSvg);
      gSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 240, rx: 16, fill: '#f8fafc' }));
      for (var i = 0; i < 100; i++) {
        var r = Math.floor(i / 10), col = i % 10, on = i < k;
        gSvg.appendChild(el('rect', { x: X + col * CELL, y: Y + r * CELL, width: CELL, height: CELL, fill: on ? '#93c5fd' : '#fff', stroke: on ? BLUE : '#cbd5e1', 'stroke-width': 1.5,
          class: 'pc-cell', 'data-on': on ? '1' : '0' }));
      }
      gSvg.appendChild(el('rect', { x: X, y: Y, width: 10 * CELL, height: 10 * CELL, fill: 'none', stroke: C.ink, 'stroke-width': 2.5 }));
      gSvg.appendChild(el('text', { x: 312, y: 78, 'text-anchor': 'middle', 'font-size': 44, 'font-weight': 800, fill: DBLUE, 'data-role': 'svg-m', text: st.m + '%' }));
      gSvg.appendChild(el('text', { x: 312, y: 140, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 800, fill: DBLUE, text: String(st.m) }));
      gSvg.appendChild(el('line', { x1: 270, y1: 152, x2: 354, y2: 152, stroke: C.ink, 'stroke-width': 3.5, 'stroke-linecap': 'round' }));
      gSvg.appendChild(el('text', { x: 312, y: 184, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 800, fill: C.ink, text: '100' }));
      mVal.textContent = st.m + '%';
      wholeSeg.draw(); gAsk.draw(c, open);

      var a = st.whole, m = st.m, cellV = model.percentOf(1, a), val = model.percentOf(m, a);
      KL.ui.clear(gOut);
      gOut.appendChild(value('cells', two(k + ' ô trong 100 ô: ' + m + '/100 = ' + m + '%', k + (k === 1 ? ' cell' : ' cells') + ' out of 100: ' + m + '/100 = ' + m + '%'), BLUE));
      if (!open) {
        gOut.appendChild(value('cell-value', two('Mỗi ô: ' + a + ' : 100 = ' + f(cellV, 'vi'), 'One cell: ' + a + ' ÷ 100 = ' + f(cellV, 'en')), BLUE));
        gOut.appendChild(value('of', two(m + '% của ' + a + ' = ' + a + ' · ' + m + '/100 = ' + f(val, 'vi'), m + '% of ' + a + ' = ' + a + ' · ' + m + '/100 = ' + f(val, 'en')), GREEN));
      }
      say(gMsg, c, open, function () {
        if (m === 0) return two('0% là không tô ô nào, nên 0% của ' + a + ' bằng 0.', '0% shades no cells, so 0% of ' + a + ' is 0.');
        if (m === 100) return two('100% là tô cả lưới, nên 100% của ' + a + ' chính là ' + a + '.', '100% shades the whole grid, so 100% of ' + a + ' is ' + a + ' itself.');
        return two(m + ' ô là ' + m + ' · ' + f(cellV, 'vi') + ' = ' + f(val, 'vi') + '; một nửa của ' + a + ' là ' + a / 2 + '. Phải nhân với ' + m + '/100, không chia cho ' + m + '.',
          m + (m === 1 ? ' cell is ' : ' cells are ') + m + ' · ' + f(cellV, 'en') + ' = ' + f(val, 'en') + '; half of ' + a + ' is ' + a / 2 + '. Multiply by ' + m + '/100, do not divide by ' + m + '.');
      });
    }

    /* ---------- SALE pane ---------- */
    var sPane = h('div.pc-pane');
    var SW = 400, BX = 20, BW = 360, BH = 38;
    var sSvg = S.create(SW, 292, { alt: two('Các thanh vẽ đúng tỉ lệ: giá cũ, giá sau khi giảm, giá sau khi tăng lại; giá chưa đoán ghi dấu hỏi', 'Bars to scale: the old price, the price after the discount, the price after going back up; a price not predicted yet shows a question mark'), maxWidth: 560 });
    var sAsk = ask('sale');
    var sOut = h('div.wk-readout', { 'data-role': 'sale-out' });
    var sMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'sale-msg' });
    var priceSeg = seg(two('Giá niêm yết (đồng)', 'List price (dong)'), model.PRICES.map(function (p) { return { value: p, label: f(p, 'vi') }; }),
      function () { return st.price; }, function (v) { move(function () { st.price = v; }); }, 'price');
    var offSeg = seg(two('Giảm', 'Off'), model.OFFS.map(function (m) { return { value: m, label: m + '%' }; }),
      function () { return st.off; }, function (v) { move(function () { st.off = v; }); }, 'off');
    var raiseBtn = h('button.wk-btn', { type: 'button', 'data-role': 'raise', onclick: function () { move(function () { st.raised = !st.raised; }); } });
    sPane.appendChild(sSvg);
    sPane.appendChild(h('div.pc-row', null, [priceSeg.node, offSeg.node, raiseBtn]));
    [sAsk.node, sMsg, sOut].forEach(function (n) { sPane.appendChild(n); });

    function label(y, vi, en, color) { sSvg.appendChild(S.biText(BX, y, two(vi, en), { size: 23, weight: 800, fill: color || C.ink, anchor: 'start', gap: 24 })); }
    function rect(x, y, w, fill, stroke, role, v) {
      sSvg.appendChild(el('rect', { x: +x.toFixed(2), y: y, width: +w.toFixed(2), height: BH, fill: fill, stroke: stroke, 'stroke-width': 2.5, 'data-role': role, 'data-value': v }));
    }
    function inBar(x, w, y, s, color) {   // a number inside a bar piece, only when it fits
      if (w >= s.length * 12.6 + 8) sSvg.appendChild(el('text', { x: +(x + w / 2).toFixed(2), y: y + 27, 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 800, fill: color, text: s }));
    }
    function unknown(y) { sSvg.appendChild(el('text', { x: BX + BW / 2, y: y + 30, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 800, fill: PURPLE, 'data-role': 'unknown', text: '?' })); }

    function drawSale(c, open) {
      var P = st.price, m = st.off, du = model.downUp(P, m), k = BW / P, lineX = BX + BW, H = st.raised ? 292 : 200;
      var saleOpen = model.bookOpen(books.sale, P + ':' + m);
      S.clear(sSvg);
      sSvg.setAttribute('viewBox', '0 0 ' + SW + ' ' + H);
      sSvg.appendChild(el('rect', { x: 0, y: 0, width: SW, height: H, rx: 16, fill: '#f8fafc' }));
      sSvg.appendChild(el('line', { x1: lineX, y1: 52, x2: lineX, y2: H - 8, stroke: RED, 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }));
      label(26, 'Giá cũ', 'Old price');
      rect(BX, 58, BW, '#e2e8f0', '#64748b', 'bar-old', P);
      inBar(BX, BW, 58, f(P, 'vi'), C.ink);
      label(118, 'Giảm ' + m + '%', m + '% off', RED);
      if (saleOpen) unknown(150);
      else {
        rect(BX, 150, du.down * k, '#dcfce7', GREEN, 'bar-new', du.down);
        rect(BX + du.down * k, 150, du.off * k, '#fee2e2', RED, 'bar-off', du.off);
        inBar(BX, du.down * k, 150, f(du.down, 'vi'), GREEN);
        inBar(BX + du.down * k, du.off * k, 150, '−' + f(du.off, 'vi'), '#b91c1c');
      }
      if (st.raised) {
        label(210, 'Tăng lại ' + m + '%', 'Back up ' + m + '%', DORANGE);
        if (open) unknown(242);
        else {
          rect(BX, 242, du.down * k, '#dcfce7', GREEN, 'bar-down', du.down);
          rect(BX + du.down * k, 242, du.up * k, '#ffedd5', ORANGE, 'bar-up', du.up);
          inBar(BX, du.down * k, 242, f(du.down, 'vi'), GREEN);
          inBar(BX + du.down * k, du.up * k, 242, '+' + f(du.up, 'vi'), DORANGE);
        }
      }
      priceSeg.draw(); offSeg.draw(); sAsk.draw(c, open);
      raiseBtn.setAttribute('aria-pressed', st.raised ? 'true' : 'false');
      KL.ui.clear(raiseBtn).appendChild(bi(two('Tăng lại ' + m + '%', 'Back up ' + m + '%')));

      KL.ui.clear(sOut);
      if (!saleOpen) {
        sOut.appendChild(value('off', two('Giảm: ' + m + '% của ' + f(P, 'vi') + ' = ' + f(P, 'vi') + ' · ' + m + '/100 = ' + f(du.off, 'vi') + ' đồng', 'Off: ' + m + '% of ' + f(P, 'en') + ' = ' + f(P, 'en') + ' · ' + m + '/100 = ' + f(du.off, 'en') + ' dong'), RED));
        sOut.appendChild(value('now', two('Giá mới: ' + f(P, 'vi') + ' − ' + f(du.off, 'vi') + ' = ' + f(du.down, 'vi') + ' đồng', 'New price: ' + f(P, 'en') + ' − ' + f(du.off, 'en') + ' = ' + f(du.down, 'en') + ' dong'), GREEN));
      }
      if (st.raised && !open) {
        sOut.appendChild(value('up', two('Tăng lại: ' + m + '% của ' + f(du.down, 'vi') + ' = ' + f(du.up, 'vi') + ', được ' + f(du.final, 'vi') + ' đồng', 'Back up: ' + m + '% of ' + f(du.down, 'en') + ' = ' + f(du.up, 'en') + ', giving ' + f(du.final, 'en') + ' dong'), ORANGE));
        sOut.appendChild(value('gap', two('Thấp hơn giá cũ ' + f(du.gap, 'vi') + ' đồng', f(du.gap, 'en') + ' dong below the old price'), PURPLE));
      }
      say(sMsg, c, open, function () {
        return st.raised
          ? two('Lần tăng tính ' + m + '% của ' + f(du.down, 'vi') + ', nhỏ hơn giá cũ, nên chỉ thêm ' + f(du.up, 'vi') + ' đồng, ít hơn ' + f(du.off, 'vi') + ' đồng đã giảm.',
            'The rise is ' + m + '% of ' + f(du.down, 'en') + ', less than the old price, so it adds only ' + f(du.up, 'en') + ' dong, less than the ' + f(du.off, 'en') + ' dong taken off.')
          : two(m + '% của ' + f(P, 'vi') + ' là ' + f(du.off, 'vi') + ' đồng, đó là số tiền được giảm.', m + '% of ' + f(P, 'en') + ' is ' + f(du.off, 'en') + ' dong; that is the amount taken off.');
      });
    }

    root0.appendChild(gPane);
    root0.appendChild(sPane);
    function update() {
      var c = now(), open = model.bookOpen(c.book, c.key);
      gPane.hidden = st.mode !== 'grid'; sPane.hidden = st.mode !== 'sale';
      modeSeg.draw();
      /* the back-up result prints the discounted price too, so that price can no longer be a first prediction */
      if (c.kind === 'back' && !open) model.bookPut(books.sale, c.key, null, false);
      if (st.mode === 'grid') drawGrid(c, open); else drawSale(c, open);
    }
    update();
    return { destroy: function () {} };
  }
  percentLab.model = model;

  KL.registerWidget('m6-percent/percent-lab', percentLab);
})(typeof window !== 'undefined' ? window : globalThis);
