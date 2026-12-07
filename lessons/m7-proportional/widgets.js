/* [Opus] m7-proportional widgets: "table-lab" = table of values for direct (y = ax) and inverse (y = a/x) proportion,
 * plus a "guess" mode (is this table direct, inverse or neither?).
 *   Direct:  bars standing at x on an axis, height y (to scale); the bar tops line up on a ray through 0.
 *   Inverse: rectangles x wide and y long on a grid of unit squares (to scale); each holds exactly a squares.
 * Pure model is exposed as KL.widgets['m7-proportional/table-lab'].model for unit tests (no DOM, no randomness).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var EPS = 1e-9;

  function same(a, b) { return Math.abs(a - b) <= EPS * Math.max(1, Math.abs(a), Math.abs(b)); }
  function round6(v) { return Math.round(v * 1e6) / 1e6; }

  var model = {
    X_VALUES: [1, 2, 3, 4, 6, 8, 12],
    DIRECT_A: [0.5, 2, 3],
    INVERSE_A: [6, 12, 24],
    /** Tables for the guess mode: x values, y values and the right answer. */
    GUESS: [
      { xs: [1, 2, 4, 5], ys: [3, 6, 12, 15], kind: 'direct' },      // y = 3x
      { xs: [2, 3, 4, 6], ys: [12, 8, 6, 4], kind: 'inverse' },      // xy = 24
      { xs: [1, 2, 3, 4], ys: [9, 8, 7, 6], kind: 'neither' },       // y = 10 - x: one up, one down
      { xs: [1, 2, 3, 4], ys: [3, 4, 5, 6], kind: 'neither' },       // y = x + 2: both up
      { xs: [5, 10, 20, 25], ys: [2, 1, 0.5, 0.4], kind: 'inverse' },// xy = 10
      { xs: [2, 4, 6, 8], ys: [1, 2, 3, 4], kind: 'direct' },        // y = 0.5x
      { xs: [1, 2, 3, 4], ys: [2, 4, 6, 9], kind: 'neither' },       // almost direct, last column breaks it
      { xs: [1, 3, 4, 6], ys: [12, 4, 3, 2], kind: 'inverse' }       // xy = 12
    ],
    /** y = kx (direct proportion with constant k). */
    directY: function (k, x) { return round6(k * x); },
    /** y = a/x (inverse proportion with constant a); null when x = 0. */
    inverseY: function (a, x) { return x === 0 ? null : round6(a / x); },
    /** pairs = [[x, y], ...] (at least 2). 'direct' if y/x is the same nonzero number in every pair (x != 0),
     *  'inverse' if x*y is the same nonzero number in every pair, otherwise 'neither'. Direct is tested first. */
    classify: function (pairs) {
      if (!pairs || pairs.length < 2) return 'neither';
      var okDirect = pairs.every(function (p) { return p[0] !== 0; }) && pairs[0][1] !== 0;
      if (okDirect) {
        var k = pairs[0][1] / pairs[0][0];
        okDirect = pairs.every(function (p) { return same(p[1] / p[0], k); });
      }
      if (okDirect) return 'direct';
      var a = pairs[0][0] * pairs[0][1];
      if (a !== 0 && pairs.every(function (p) { return same(p[0] * p[1], a); })) return 'inverse';
      return 'neither';
    },
    /** The constant of proportionality for kind 'direct' (y/x) or 'inverse' (xy); null if the pairs are not of that kind. */
    coefficient: function (pairs, kind) {
      var c = model.classify(pairs);
      if (kind === 'direct' && c === 'direct') return round6(pairs[0][1] / pairs[0][0]);
      if (kind === 'inverse' && (c === 'inverse' || model.isInverse(pairs))) return round6(pairs[0][0] * pairs[0][1]);
      return null;
    },
    isInverse: function (pairs) {
      if (!pairs || pairs.length < 2) return false;
      var a = pairs[0][0] * pairs[0][1];
      return a !== 0 && pairs.every(function (p) { return same(p[0] * p[1], a); });
    },
    /** Direct: y1/x1 = y2/x2, so y2 = y1 * x2 / x1. */
    solveDirect: function (x1, y1, x2) { return x1 === 0 ? null : round6(y1 * x2 / x1); },
    /** Inverse: x1*y1 = x2*y2, so y2 = x1 * y1 / x2. */
    solveInverse: function (x1, y1, x2) { return x2 === 0 ? null : round6(x1 * y1 / x2); },
    /** Rows of the lab table: [{ x, y, q }] where q = y/x (direct) or x*y (inverse); xs are sorted. */
    table: function (kind, a, xs) {
      return xs.slice().sort(function (p, q) { return p - q; }).map(function (x) {
        var y = kind === 'direct' ? model.directY(a, x) : model.inverseY(a, x);
        return { x: x, y: y, q: kind === 'direct' ? round6(y / x) : round6(x * y) };
      });
    },
    /** True when the chosen xs contain some x together with 2x. */
    hasDouble: function (xs) { return xs.some(function (x) { return xs.indexOf(2 * x) >= 0; }); },
    /** Guess mode: the ratios, products and verdict for table i, and whether `answer` is right. */
    checkGuess: function (i, answer) {
      var g = model.GUESS[i], pairs = g.xs.map(function (x, j) { return [x, g.ys[j]]; });
      return {
        right: answer === g.kind, kind: g.kind, computed: model.classify(pairs),
        ratios: pairs.map(function (p) { return round6(p[1] / p[0]); }),
        products: pairs.map(function (p) { return round6(p[0] * p[1]); })
      };
    },
    /** Number as text: vi uses a decimal comma, en a decimal point; up to 3 decimals. */
    fmt: function (v, lang) {
      if (v == null) return '–';
      var s = String(Math.round(v * 1000) / 1000);
      if (s.charAt(0) === '-') s = '−' + s.slice(1);
      return lang === 'en' ? s : s.replace('.', ',');
    }
  };

  var COLS = ['#2563eb', '#ea580c', '#16a34a', '#7c3aed', '#db2777', '#0d9488', '#ca8a04'];

  function tableLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var st = { mode: 'direct', aD: 2, aI: 12, xsD: [1, 2], xsI: [1, 2], g: 0, answered: null, rightCount: 0, rightSet: {} };
    var W = 400, H = 270;
    KL.ui.addStyle('m7-proportional', '.pl-lab .wk-btn{min-height:44px}.pl-xs .wk-seg button{min-width:48px;font-size:1rem}' +
      '.pl-table{border-collapse:collapse;margin-top:.6rem;font-weight:800;font-variant-numeric:tabular-nums}' +
      '.pl-table th,.pl-table td{border:2px solid var(--line,#cbd5e1);padding:.3rem .55rem;text-align:center;min-width:2.6rem}' +
      '.pl-table th{background:var(--soft,#f1f5f9);text-align:left;font-size:.85rem}.pl-table tr.pl-q td{background:#dcfce7;color:#15803d}' +
      '.pl-scroll{overflow-x:auto;max-width:100%}.pl-guess .wk-btn{font-size:1rem}.pl-guess .wk-btn[aria-pressed="true"]{border-color:var(--subj,var(--primary));background:var(--subj-soft,var(--info-soft))}.pl-guess .wk-btn:disabled:not([aria-pressed="true"]){opacity:.55}.pl-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}');

    function lang() { return ctx.lang ? ctx.lang() : 'vi'; }
    function f(v) { return model.fmt(v, lang() === 'en' ? 'en' : 'vi'); }
    function fv(v) { return model.fmt(v, 'vi'); }
    function fe(v) { return model.fmt(v, 'en'); }

    var wrap = h('div.pl-lab');
    host.appendChild(wrap);

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options().forEach(function (o) {
          var on = typeof get() === 'object' ? get().indexOf(o.value) >= 0 : get() === o.value;
          box.appendChild(h('button', { type: 'button', 'aria-pressed': on ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); render(); } }, typeof o.label === 'string' ? o.label : bi(o.label)));
        });
      }
      draw();
      var node = h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
      node.redraw = draw;
      return node;
    }

    var modeSeg = seg({ vi: 'Kiểu', en: 'Type' }, function () {
      return [{ value: 'direct', label: { vi: 'Thuận', en: 'Direct' } }, { value: 'inverse', label: { vi: 'Nghịch', en: 'Inverse' } }, { value: 'guess', label: { vi: 'Đoán', en: 'Guess' } }];
    }, function () { return st.mode; }, function (v) { st.mode = v; }, 'mode');
    var aSeg = seg({ vi: 'Hệ số tỉ lệ a', en: 'Constant a' }, function () {
      return (st.mode === 'inverse' ? model.INVERSE_A : model.DIRECT_A).map(function (a) { return { value: a, label: f(a) }; });
    }, function () { return st.mode === 'inverse' ? st.aI : st.aD; }, function (v) { if (st.mode === 'inverse') st.aI = v; else st.aD = v; }, 'coef');
    var xSeg = seg({ vi: 'Bấm để thêm hoặc bỏ giá trị x', en: 'Tap to add or remove an x value' }, function () {
      return model.X_VALUES.map(function (x) { return { value: x, label: String(x) }; });
    }, function () { return st.mode === 'inverse' ? st.xsI : st.xsD; }, function (v) {
      var xs = st.mode === 'inverse' ? st.xsI : st.xsD, i = xs.indexOf(v);
      if (i >= 0) xs.splice(i, 1); else xs.push(v);
    }, 'xs');
    xSeg.className += ' pl-xs';

    var svg = S.create(W, H, { alt: { vi: 'Hình minh hoạ bảng giá trị: cột hoặc hình chữ nhật', en: 'Picture of the table of values: bars or rectangles' } });
    var tableBox = h('div.pl-scroll', { 'data-role': 'table' });
    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var labPane = h('div', null, [h('div.wk-controls', null, [aSeg]), h('div.wk-controls', null, [xSeg])]);
    var guessBtns = h('div.pl-row.pl-guess', { 'data-role': 'guess-buttons' });
    var nextBtn = h('button.wk-btn', { type: 'button', 'data-role': 'next', onclick: function () { st.g = (st.g + 1) % model.GUESS.length; st.answered = null; render(); } }, bi({ vi: 'Bảng khác', en: 'Another table' }));
    var guessPane = h('div', null, [guessBtns, h('div.pl-row', null, [nextBtn])]);

    wrap.appendChild(h('div.wk-controls', null, [modeSeg]));
    wrap.appendChild(svg);
    wrap.appendChild(labPane);
    wrap.appendChild(guessPane);
    wrap.appendChild(tableBox);
    wrap.appendChild(readout);
    wrap.appendChild(msg);

    [['direct', { vi: 'Tỉ lệ thuận', en: 'Direct' }], ['inverse', { vi: 'Tỉ lệ nghịch', en: 'Inverse' }], ['neither', { vi: 'Không phải cả hai', en: 'Neither' }]].forEach(function (b) {
      guessBtns.appendChild(h('button.wk-btn', { type: 'button', 'data-value': b[0], onclick: function () { answer(b[0]); } }, bi(b[1])));
    });

    function answer(kind) {
      if (st.answered) return;
      st.answered = kind;
      var r = model.checkGuess(st.g, kind);
      if (r.right && !st.rightSet[st.g]) { st.rightSet[st.g] = true; st.rightCount++; }
      if (st.rightCount >= 3) ctx.done('guess');
      render();
    }

    /* ---------- table (HTML) ---------- */
    function drawTable(xs, ys, qLabel, qs, colors) {
      KL.ui.clear(tableBox);
      var t = h('table.pl-table');
      function row(head, vals, cls, colorize) {
        var tr = h('tr' + (cls ? '.' + cls : ''));
        tr.appendChild(h('th', { scope: 'row' }, head));
        vals.forEach(function (v, i) { tr.appendChild(h('td', colorize && colors ? { style: 'color:' + colors[i] } : null, v)); });
        t.appendChild(tr);
      }
      row('x', xs.map(f), null, true);
      row('y', ys.map(f), null, false);
      if (qLabel) row(qLabel, qs.map(f), 'pl-q', false);
      tableBox.appendChild(t);
    }

    /* ---------- pictures (SVG) ---------- */
    function axes(x0, y0, x1, y1) {
      svg.appendChild(el('line', { x1: x0, y1: y0, x2: x1 + 8, y2: y0, stroke: C.ink, 'stroke-width': 3 }));
      svg.appendChild(el('line', { x1: x0, y1: y0, x2: x0, y2: y1 - 8, stroke: C.ink, 'stroke-width': 3 }));
      svg.appendChild(el('text', { x: x1 + 20, y: y0 + 6, 'font-size': 18, 'font-weight': 800, fill: C.ink, text: 'x' }));
      svg.appendChild(el('text', { x: x0 - 18, y: y1 + 4, 'font-size': 18, 'font-weight': 800, fill: C.ink, text: 'y' }));
    }
    /** bars of height y standing at x (to scale). xmax, ymax set the scale. ray: draw y = kx through 0. */
    function drawBars(pairs, xmax, ymax, ray, colorOf) {
      var x0 = 40, y0 = 236, x1 = 360, y1 = 24, sx = (x1 - x0) / xmax, sy = (y0 - y1) / ymax;
      axes(x0, y0, x1, y1);
      svg.appendChild(el('text', { x: x0 - 8, y: y0 + 24, 'font-size': 18, 'font-weight': 800, fill: C.muted, 'text-anchor': 'middle', text: '0' }));
      if (ray != null) {
        var xe = Math.min(xmax, ymax / ray);
        svg.appendChild(el('line', { x1: x0, y1: y0, x2: x0 + xe * sx, y2: y0 - ray * xe * sy, stroke: C.green, 'stroke-width': 2.5, 'stroke-dasharray': '7 6', 'data-role': 'ray' }));
      }
      var bw = Math.max(8, Math.min(18, sx * 0.8));
      pairs.forEach(function (p, i) {
        var cx = x0 + p[0] * sx, hh = p[1] * sy;
        svg.appendChild(el('rect', { x: cx - bw / 2, y: y0 - hh, width: bw, height: hh, rx: 3, fill: colorOf(i), 'fill-opacity': 0.75, stroke: colorOf(i), 'stroke-width': 2, 'data-role': 'bar', 'data-x': p[0], 'data-y': p[1] }));
        svg.appendChild(el('text', { x: cx, y: y0 + 24, 'font-size': 18, 'font-weight': 800, fill: colorOf(i), 'text-anchor': 'middle', text: f(p[0]) }));
      });
    }
    /** rectangles x wide and y tall side by side, one shared scale u (px per unit), unit grid inside */
    function drawRects(pairs, colorOf) {
      var gap = 10, x0 = 14, base = 238, top = 16;
      var sumX = pairs.reduce(function (s, p) { return s + p[0]; }, 0), maxY = Math.max.apply(null, pairs.map(function (p) { return p[1]; }));
      var u = Math.min((W - 2 * x0 - gap * Math.max(0, pairs.length - 1)) / Math.max(1, sumX), (base - top) / maxY, 40);
      var x = x0 + Math.max(0, (W - 2 * x0 - gap * Math.max(0, pairs.length - 1) - sumX * u) / 2);
      pairs.forEach(function (p, i) {
        var w = p[0] * u, hh = p[1] * u, y = base - hh, c = colorOf(i), g = el('g', { 'data-role': 'rect', 'data-x': p[0], 'data-y': p[1] });
        g.appendChild(el('rect', { x: x, y: y, width: w, height: hh, fill: c, 'fill-opacity': 0.25 }));
        for (var k = 1; k < p[0]; k++) g.appendChild(el('line', { x1: x + k * u, y1: y, x2: x + k * u, y2: base, stroke: c, 'stroke-width': 1 }));
        for (var j = 1; j < p[1] - EPS; j++) g.appendChild(el('line', { x1: x, y1: base - j * u, x2: x + w, y2: base - j * u, stroke: c, 'stroke-width': 1 }));
        g.appendChild(el('rect', { x: x, y: y, width: w, height: hh, fill: 'none', stroke: c, 'stroke-width': 2.5 }));
        svg.appendChild(g);
        svg.appendChild(el('text', { x: x + w / 2, y: base + 24, 'font-size': 18, 'font-weight': 800, fill: c, 'text-anchor': 'middle', text: f(p[0]) }));
        x += w + gap;
      });
    }

    function setMsg(text) { KL.ui.clear(msg).appendChild(bi(text)); }
    function setReadout(items) { KL.ui.clear(readout); items.forEach(function (t) { readout.appendChild(bi(t, 'span', 'wk-value')); }); }

    function renderLab() {
      var kind = st.mode, a = kind === 'direct' ? st.aD : st.aI, xs = kind === 'direct' ? st.xsD : st.xsI;
      var rows = model.table(kind, a, xs), pairs = rows.map(function (r) { return [r.x, r.y]; });
      var colorOf = function (i) { return COLS[model.X_VALUES.indexOf(rows[i].x) % COLS.length]; };
      drawTable(rows.map(function (r) { return r.x; }), rows.map(function (r) { return r.y; }), kind === 'direct' ? 'y/x' : 'x · y', rows.map(function (r) { return r.q; }), rows.map(function (r, i) { return colorOf(i); }));
      if (!rows.length) {
        setReadout([]);
        setMsg({ vi: 'Bấm một vài giá trị x để đưa vào bảng.', en: 'Tap a few x values to put them in the table.' });
        return;
      }
      if (kind === 'direct') {
        drawBars(pairs, 12, model.directY(a, 12), a, colorOf);
        setReadout([{ vi: 'y = ' + fv(a) + 'x', en: 'y = ' + fe(a) + 'x' }, { vi: 'y/x = ' + fv(a) + ' ở mọi cột', en: 'y/x = ' + fe(a) + ' in every column' }]);
        setMsg(rows.length < 2
          ? { vi: 'Thêm vài giá trị x nữa để so sánh các cột.', en: 'Add a few more x values to compare the columns.' }
          : { vi: 'x gấp bao nhiêu lần thì y gấp bấy nhiêu lần. Chia y cho x ở mỗi cột luôn được ' + fv(a) + ', nên y tỉ lệ thuận với x theo hệ số ' + fv(a) + '. Đỉnh các cột thẳng hàng với điểm 0.',
              en: 'Multiply x by some number and y is multiplied by the same number. y divided by x is always ' + fe(a) + ', so y is directly proportional to x with constant ' + fe(a) + '. The bar tops line up with 0.' });
        if (rows.length >= 3) ctx.done('direct');
      } else {
        drawRects(pairs, colorOf);
        var dbl = model.hasDouble(xs);
        setReadout([{ vi: 'y = ' + fv(a) + '/x', en: 'y = ' + fe(a) + '/x' }, { vi: 'mỗi hình có ' + fv(a) + ' ô vuông', en: 'each shape has ' + fe(a) + ' unit squares' }]);
        var pair = null;
        if (dbl) { var xd = xs.filter(function (x) { return xs.indexOf(2 * x) >= 0; }).sort(function (p, q) { return p - q; })[0]; pair = [xd, model.inverseY(a, xd), model.inverseY(a, 2 * xd)]; }
        setMsg(rows.length < 2
          ? { vi: 'Thêm vài giá trị x nữa để so sánh các hình.', en: 'Add a few more x values to compare the shapes.' }
          : pair
            ? { vi: 'x từ ' + fv(pair[0]) + ' lên ' + fv(2 * pair[0]) + ' (gấp 2) thì y từ ' + fv(pair[1]) + ' xuống ' + fv(pair[2]) + ' (giảm 2 lần). Tích x · y luôn bằng ' + fv(a) + ': y tỉ lệ nghịch với x theo hệ số ' + fv(a) + '.',
                en: 'x goes from ' + fe(pair[0]) + ' to ' + fe(2 * pair[0]) + ' (doubled) and y from ' + fe(pair[1]) + ' to ' + fe(pair[2]) + ' (halved). x · y is always ' + fe(a) + ': y is inversely proportional to x with constant ' + fe(a) + '.' }
            : { vi: 'Hình rộng hơn thì ngắn hơn, nhưng số ô vuông không đổi: x · y luôn bằng ' + fv(a) + '. Thử chọn một số x và cả số gấp đôi nó.',
                en: 'Wider shapes are shorter, but the number of squares stays the same: x · y is always ' + fe(a) + '. Try choosing some x and its double.' });
        if (rows.length >= 3) ctx.done('inverse');
        if (dbl) ctx.done('double');
      }
    }

    function renderGuess() {
      var g = model.GUESS[st.g], pairs = g.xs.map(function (x, j) { return [x, g.ys[j]]; });
      var xmax = Math.max.apply(null, g.xs), ymax = Math.max.apply(null, g.ys);
      var res = st.answered ? model.checkGuess(st.g, st.answered) : null;
      drawBars(pairs, xmax * 1.1, ymax * 1.1, res && g.kind === 'direct' ? g.ys[0] / g.xs[0] : null, function () { return C.purple; });
      KL.ui.clear(tableBox);
      var t = h('table.pl-table');
      function row(head, vals, cls) {
        var tr = h('tr' + (cls ? '.' + cls : ''));
        tr.appendChild(h('th', { scope: 'row' }, head));
        vals.forEach(function (v) { tr.appendChild(h('td', null, f(v))); });
        t.appendChild(tr);
      }
      row('x', g.xs); row('y', g.ys);
      if (res) { row('y/x', res.ratios, res.kind === 'direct' ? 'pl-q' : null); row('x · y', res.products, res.kind === 'inverse' ? 'pl-q' : null); }
      tableBox.appendChild(t);
      Array.prototype.forEach.call(guessBtns.children, function (b) {
        b.setAttribute('aria-pressed', st.answered === b.getAttribute('data-value') ? 'true' : 'false');
        b.disabled = !!st.answered;
      });
      setReadout([{ vi: 'Đoán đúng: ' + st.rightCount, en: 'Right guesses: ' + st.rightCount }]);
      if (!res) { setMsg({ vi: 'Bảng này là tỉ lệ thuận, tỉ lệ nghịch hay không phải cả hai? Con tính thử y/x và x · y ở vài cột.', en: 'Is this table direct, inverse or neither? Try y/x and x · y in a few columns.' }); return; }
      var why = {
        direct: { vi: 'y/x luôn bằng ' + fv(res.ratios[0]) + ' nên đây là tỉ lệ thuận.', en: 'y/x is always ' + fe(res.ratios[0]) + ', so this is direct proportion.' },
        inverse: { vi: 'x · y luôn bằng ' + fv(res.products[0]) + ' nên đây là tỉ lệ nghịch.', en: 'x · y is always ' + fe(res.products[0]) + ', so this is inverse proportion.' },
        neither: { vi: 'Cả y/x lẫn x · y đều thay đổi, nên không phải cả hai.', en: 'Both y/x and x · y change, so it is neither.' }
      }[res.kind];
      setMsg({ vi: (res.right ? 'Chính xác. ' : 'Chưa đúng. ') + why.vi, en: (res.right ? 'Correct. ' : 'Not quite. ') + why.en });
    }

    function render() {
      modeSeg.redraw(); aSeg.redraw(); xSeg.redraw();
      S.clear(svg);
      svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, rx: 14, fill: '#f8fafc' }));
      labPane.hidden = st.mode === 'guess';
      guessPane.hidden = st.mode !== 'guess';
      if (st.mode === 'guess') renderGuess(); else renderLab();
    }

    if (ctx.onLang) ctx.onLang(render);
    render();
    return { destroy: function () {} };
  }
  tableLab.model = model;

  KL.registerWidget('m7-proportional/table-lab', tableLab);
})(typeof window !== 'undefined' ? window : globalThis);
