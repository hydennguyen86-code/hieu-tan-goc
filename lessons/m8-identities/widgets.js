/* [Opus] m8-identities widgets: "square-lab" = the three identities as areas, drawn to scale on a unit grid.
 *   plus   : the square of side a + b cut into a², ab, ab, b²
 *   minus  : the square of side a, the purple corner (a − b)², two strips a × b taken away, corner b² given back
 *   diff   : a² with the corner b² cut out (an L), the lower piece turned and moved: a rectangle (a + b) × (a − b)
 *   mental : 101², 97², 39 · 41 … split with the identities
 * Pure model: KL.widgets['m8-identities/square-lab'].model (unit tests in tests/m8-identities.test.js).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /** 10201 -> '10 201', -200 -> '−200' (groups of three digits separated by a space, as in the textbook). */
  function fmt(n) {
    var s = String(Math.abs(n));
    if (s.length >= 4) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return (n < 0 ? '−' : '') + s;
  }
  function areaOf(list) { return list.reduce(function (t, p) { return t + p.area; }, 0); }

  var model = {
    A_VALUES: [2, 3, 4, 5, 6, 7, 8, 9],
    B_VALUES: [1, 2, 3, 4, 5],
    /** mental-maths buttons: squares near a round number and products of two numbers the same distance from a round number */
    MENTAL: [
      { kind: 'square', n: 101 }, { kind: 'square', n: 97 }, { kind: 'square', n: 103 }, { kind: 'square', n: 96 },
      { kind: 'square', n: 31 }, { kind: 'square', n: 29 },
      { kind: 'product', x: 39, y: 41 }, { kind: 'product', x: 99, y: 101 }, { kind: 'product', x: 28, y: 32 }
    ],
    fmt: fmt,

    /** (a + b)²: four pieces in grid units (x, y from the top-left corner). */
    squareParts: function (a, b) {
      var parts = [
        { id: 'a2', x: 0, y: 0, w: a, h: a, area: a * a },
        { id: 'ab-right', x: a, y: 0, w: b, h: a, area: a * b },
        { id: 'ab-below', x: 0, y: a, w: a, h: b, area: a * b },
        { id: 'b2', x: a, y: a, w: b, h: b, area: b * b }
      ];
      return { side: a + b, total: (a + b) * (a + b), parts: parts, sum: areaOf(parts) };
    },

    /** (a − b)² inside the square of side a (0 < b < a). Pieces tile a²; the two strips a × b overlap on the corner b². */
    minusParts: function (a, b) {
      var c = a - b;
      var parts = [
        { id: 'inner', x: 0, y: 0, w: c, h: c, area: c * c },
        { id: 'right', x: c, y: 0, w: b, h: c, area: b * c },
        { id: 'below', x: 0, y: c, w: c, h: b, area: b * c },
        { id: 'corner', x: c, y: c, w: b, h: b, area: b * b }
      ];
      var strips = [
        { id: 'strip-right', x: c, y: 0, w: b, h: a, area: a * b },
        { id: 'strip-below', x: 0, y: c, w: a, h: b, area: a * b }
      ];
      return { side: a, inner: c, total: c * c, big: a * a, parts: parts, sum: areaOf(parts), strips: strips,
        removed: 2 * a * b, addBack: b * b, result: a * a - 2 * a * b + b * b };
    },

    /** a² − b²: the L left after cutting the corner b² (0 < b < a), before and after moving the lower piece. */
    diffParts: function (a, b) {
      var c = a - b;
      var top = { id: 'top', x: 0, y: 0, w: a, h: c, area: a * c };
      return {
        area: a * a - b * b,
        cut: { id: 'cut', x: c, y: c, w: b, h: b, area: b * b },
        before: [top, { id: 'low', x: 0, y: c, w: c, h: b, area: c * b }],
        after: [top, { id: 'low', x: a, y: 0, w: b, h: c, area: b * c }],          // the lower piece turned a quarter turn
        rect: { w: a + b, h: c, area: (a + b) * c }
      };
    },

    /** Both sides of an identity for numbers a, b, and the value of the usual wrong version. kind: 'plus' (default) | 'minus' | 'diff'. */
    check: function (a, b, kind) {
      var left, right, naive;
      if (kind === 'minus') { left = (a - b) * (a - b); right = a * a - 2 * a * b + b * b; naive = a * a - b * b; }
      else if (kind === 'diff') { left = a * a - b * b; right = (a + b) * (a - b); naive = (a - b) * (a - b); }
      else { kind = 'plus'; left = (a + b) * (a + b); right = a * a + 2 * a * b + b * b; naive = a * a + b * b; }
      return { kind: kind, a: a, b: b, left: left, right: right, equal: left === right, naive: naive, naiveEqual: naive === left };
    },

    /** n² split around the nearest multiple of 10: n = base + d, n² = base² + 2·base·d + d². */
    mentalSquare: function (n) {
      var base = Math.round(n / 10) * 10, d = n - base;
      var parts = [base * base, 2 * base * d, d * d];
      return { n: n, base: base, d: d, parts: parts, total: n * n, sum: parts[0] + parts[1] + parts[2] };
    },

    /** x · y with x + y even: m = middle, d = half the gap, x · y = (m − d)(m + d) = m² − d². */
    mentalProduct: function (x, y) {
      if ((x + y) % 2 !== 0) return null;
      var m = (x + y) / 2, d = Math.abs(x - y) / 2;
      return { x: x, y: y, mid: m, d: d, parts: [m * m, d * d], total: x * y, value: m * m - d * d };
    },

    /** minus/diff pictures need b < a: the largest b allowed for a given a. */
    fitsB: function (a, b, mode) { return mode === 'plus' ? true : b < a; }
  };

  function squareLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626';
    var FILL = { a2: '#bfdbfe', ab: '#fed7aa', b2: '#bbf7d0', inner: '#ddd6fe', low: '#99f6e4' };
    var STROKE = { a2: '#1d4ed8', ab: '#c2410c', b2: '#15803d', inner: '#6d28d9', low: '#0f766e' };
    var st = { mode: 'plus', a: 5, b: 2, moved: false, mental: 0 };
    var seenPlus = {}, seenMinus = {}, seenMental = {}, doneTasks = {};
    KL.ui.addStyle('m8-identities', '.m8i-lab .wk-seg button{min-height:46px;min-width:46px}.m8i-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;margin-top:.6rem}' +
      '.m8i-lab .wk-seg button:disabled{opacity:.3;cursor:not-allowed}.m8i-pane[hidden],.m8i-lab [hidden]{display:none}' +
      '.m8i-big{font-size:1.15rem}.m8i-lab .wk-readout{flex-direction:column;align-items:flex-start}');
    var wrap = h('div.m8i-lab');
    host.appendChild(wrap);

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            disabled: o.off && o.off() ? true : null, onclick: function () { set(o.value); redrawAll(); } }, bi(o.label)));
        });
      }
      draw();
      var group = h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
      group.redraw = draw;
      return group;
    }
    function same(s) { return { vi: s, en: s }; }

    var segs = [];
    segs.push(seg({ vi: 'Chọn hằng đẳng thức', en: 'Choose an identity' }, [
      { value: 'plus', label: same('(a + b)²') }, { value: 'minus', label: same('(a − b)²') },
      { value: 'diff', label: same('a² − b²') }, { value: 'mental', label: { vi: 'Tính nhẩm', en: 'Mental maths' } }
    ], function () { return st.mode; }, function (v) {
      st.mode = v; st.moved = false;
      if (!model.fitsB(st.a, st.b, v)) st.b = st.a - 1;
    }, 'mode'));
    wrap.appendChild(h('div.wk-controls', null, [segs[0]]));

    var svg = S.create(340, 320, { alt: { vi: 'Hình vuông vẽ đúng tỉ lệ trên lưới ô vuông, chia thành các mảnh có diện tích ghi bên trong', en: 'A square drawn to scale on a grid, cut into pieces with their areas written inside' } });
    wrap.appendChild(svg);

    var abRow = h('div.m8i-row');
    segs.push(seg(same('a ='), model.A_VALUES.map(function (n) { return { value: n, label: same(String(n)) }; }),
      function () { return st.a; }, function (v) { st.a = v; st.moved = false; if (!model.fitsB(v, st.b, st.mode)) st.b = v - 1 > 5 ? 5 : v - 1; }, 'a'));
    segs.push(seg(same('b ='), model.B_VALUES.map(function (n) { return { value: n, label: same(String(n)), off: function () { return !model.fitsB(st.a, n, st.mode); } }; }),
      function () { return st.b; }, function (v) { st.b = v; st.moved = false; }, 'b'));
    abRow.appendChild(segs[1]); abRow.appendChild(segs[2]);
    var moveBtn = h('button.wk-btn', { type: 'button', 'data-role': 'move', onclick: function () { st.moved = !st.moved; redrawAll(); } });
    var moveGroup = h('div.wk-group', null, [bi({ vi: 'Cắt ghép', en: 'Cut and move' }, 'span', 'wk-label'), moveBtn]);
    abRow.appendChild(moveGroup);
    wrap.appendChild(abRow);

    var mentalRow = h('div.m8i-row');
    segs.push(seg({ vi: 'Chọn phép tính', en: 'Choose a calculation' }, model.MENTAL.map(function (m, i) {
      return { value: i, label: same(m.kind === 'square' ? m.n + '²' : m.x + ' · ' + m.y) };
    }), function () { return st.mental; }, function (v) { st.mental = v; }, 'mental'));
    mentalRow.appendChild(segs[3]);
    wrap.appendChild(mentalRow);

    var out = h('div.wk-readout', { 'data-role': 'out' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(out); wrap.appendChild(msg);

    /* ---------- drawing (grid units -> pixels) ---------- */
    var X0 = 44, Y0 = 40;
    function unit(side) { return Math.min(36, Math.floor(250 / side)); }
    function piece(p, u, fill, stroke, label) {
      svg.appendChild(el('rect', { x: X0 + p.x * u, y: Y0 + p.y * u, width: p.w * u, height: p.h * u, fill: fill, stroke: stroke, 'stroke-width': 2.5, 'data-role': 'piece', 'data-id': p.id }));
      for (var i = 1; i < p.w; i++) svg.appendChild(el('line', { x1: X0 + (p.x + i) * u, y1: Y0 + p.y * u, x2: X0 + (p.x + i) * u, y2: Y0 + (p.y + p.h) * u, stroke: stroke, 'stroke-opacity': 0.3, 'stroke-width': 1 }));
      for (var j = 1; j < p.h; j++) svg.appendChild(el('line', { x1: X0 + p.x * u, y1: Y0 + (p.y + j) * u, x2: X0 + (p.x + p.w) * u, y2: Y0 + (p.y + j) * u, stroke: stroke, 'stroke-opacity': 0.3, 'stroke-width': 1 }));
      if (label != null && p.w * u >= 34 && p.h * u >= 26) text(X0 + (p.x + p.w / 2) * u, Y0 + (p.y + p.h / 2) * u + 7, label, INK, 20);
    }
    function text(x, y, s, fill, size, anchor) {
      svg.appendChild(el('text', { x: x, y: y, 'text-anchor': anchor || 'middle', 'font-size': size || 18, 'font-weight': 800, fill: fill || INK,
        stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke', text: s }));
    }
    /* side lengths: marks along the top (cuts at the given unit positions) and the left */
    function sides(u, top, left) {
      var x = 0;
      top.forEach(function (len, i) {
        svg.appendChild(el('line', { x1: X0 + x * u + 2, y1: Y0 - 12, x2: X0 + (x + len) * u - 2, y2: Y0 - 12, stroke: i % 2 ? '#c2410c' : '#1d4ed8', 'stroke-width': 3, 'stroke-linecap': 'round' }));
        text(X0 + (x + len / 2) * u, Y0 - 18, String(len), i % 2 ? '#c2410c' : '#1d4ed8', 18);
        x += len;
      });
      var y = 0;
      left.forEach(function (len, i) {
        svg.appendChild(el('line', { x1: X0 - 12, y1: Y0 + y * u + 2, x2: X0 - 12, y2: Y0 + (y + len) * u - 2, stroke: i % 2 ? '#c2410c' : '#1d4ed8', 'stroke-width': 3, 'stroke-linecap': 'round' }));
        text(X0 - 20, Y0 + (y + len / 2) * u + 6, String(len), i % 2 ? '#c2410c' : '#1d4ed8', 18, 'end');
        y += len;
      });
    }

    function values(list) {
      KL.ui.clear(out);
      list.forEach(function (v) { out.appendChild(bi(v, 'span', 'wk-value m8i-big')); });
    }
    function say(m) { KL.ui.clear(msg).appendChild(bi(m)); }

    function drawPlus() {
      var a = st.a, b = st.b, sp = model.squareParts(a, b), u = unit(sp.side), c = model.check(a, b, 'plus'), F = fmt;
      sp.parts.forEach(function (p) {
        var k = p.id === 'a2' ? 'a2' : (p.id === 'b2' ? 'b2' : 'ab');
        piece(p, u, FILL[k], STROKE[k], F(p.area));
      });
      sides(u, [a, b], [a, b]);
      values([
        same('(a + b)² = (' + a + ' + ' + b + ')² = ' + (a + b) + '² = ' + F(c.left)),
        same('a² + 2ab + b² = ' + F(a * a) + ' + ' + F(2 * a * b) + ' + ' + F(b * b) + ' = ' + F(c.right)),
        same('a² + b² = ' + F(a * a) + ' + ' + F(b * b) + ' = ' + F(c.naive) + ' ≠ ' + F(c.left))
      ]);
      say({ vi: 'Hình vuông cạnh ' + (a + b) + ' có ' + F(c.left) + ' ô. Bốn mảnh: ' + F(a * a) + ' + ' + F(a * b) + ' + ' + F(a * b) + ' + ' + F(b * b) + '. Nếu chỉ lấy a² + b² thì thiếu hai mảnh cam, tức là ' + F(2 * a * b) + ' ô.',
        en: 'The square of side ' + (a + b) + ' has ' + F(c.left) + ' cells. Four pieces: ' + F(a * a) + ' + ' + F(a * b) + ' + ' + F(a * b) + ' + ' + F(b * b) + '. Taking only a² + b² leaves out the two orange pieces: ' + F(2 * a * b) + ' cells.' });
      seenPlus[a + ',' + b] = true;
      if (Object.keys(seenPlus).length >= 3 && !doneTasks['plus-pieces']) { doneTasks['plus-pieces'] = true; ctx.done('plus-pieces'); }
    }

    function drawMinus() {
      var a = st.a, b = st.b, mp = model.minusParts(a, b), u = unit(a), c = model.check(a, b, 'minus'), F = fmt;
      mp.parts.forEach(function (p) {
        var k = { inner: 'inner', right: 'ab', below: 'ab', corner: 'b2' }[p.id];
        piece(p, u, FILL[k], STROKE[k], p.id === 'inner' ? F(p.area) : null);
      });
      mp.strips.forEach(function (s, i) {
        svg.appendChild(el('rect', { x: X0 + s.x * u + (i ? 3 : 5), y: Y0 + s.y * u + (i ? 5 : 3), width: s.w * u - 8, height: s.h * u - 8, fill: 'none', stroke: RED, 'stroke-width': 3, 'stroke-dasharray': '7 5', 'data-role': 'strip' }));
      });
      sides(u, [a - b, b], [a - b, b]);
      values([
        same('(a − b)² = (' + a + ' − ' + b + ')² = ' + (a - b) + '² = ' + F(c.left)),
        same('a² − 2ab + b² = ' + F(a * a) + ' − ' + F(2 * a * b) + ' + ' + F(b * b) + ' = ' + F(c.right)),
        same('a² − b² = ' + F(a * a) + ' − ' + F(b * b) + ' = ' + F(c.naive) + ' ≠ ' + F(c.left))
      ]);
      say({ vi: 'Hình vuông tím cạnh ' + (a - b) + ' có ' + F(c.left) + ' ô. Lấy ' + F(a * a) + ' ô bỏ đi hai dải viền đỏ, mỗi dải ' + F(a * b) + ' ô. Góc xanh lá ' + F(b * b) + ' ô nằm trong cả hai dải nên bị bỏ hai lần, phải cộng lại ' + F(b * b) + '.',
        en: 'The purple square of side ' + (a - b) + ' has ' + F(c.left) + ' cells. Take ' + F(a * a) + ' cells and remove the two red-outlined strips of ' + F(a * b) + ' cells each. The green corner of ' + F(b * b) + ' cells is in both strips, so it was removed twice: add ' + F(b * b) + ' back.' });
      seenMinus[a + ',' + b] = true;
      if (Object.keys(seenMinus).length >= 2 && !doneTasks['minus-corner']) { doneTasks['minus-corner'] = true; ctx.done('minus-corner'); }
    }

    function drawDiff() {
      var a = st.a, b = st.b, dp = model.diffParts(a, b), u = unit(a + b), F = fmt;
      var list = st.moved ? dp.after : dp.before;
      if (!st.moved) {
        svg.appendChild(el('rect', { x: X0 + dp.cut.x * u + 2, y: Y0 + dp.cut.y * u + 2, width: dp.cut.w * u - 4, height: dp.cut.h * u - 4, fill: '#fff', stroke: RED, 'stroke-width': 3, 'stroke-dasharray': '7 5', 'data-role': 'cut' }));
      }
      list.forEach(function (p) { piece(p, u, p.id === 'top' ? FILL.a2 : FILL.low, p.id === 'top' ? STROKE.a2 : STROKE.low, F(p.area)); });
      if (st.moved) sides(u, [a, b], [a - b]); else sides(u, [a], [a - b, b]);
      values(st.moved ? [
        same('(a + b)(a − b) = ' + (a + b) + ' · ' + (a - b) + ' = ' + F(dp.rect.area)),
        same('a² − b² = ' + F(a * a) + ' − ' + F(b * b) + ' = ' + F(dp.area))
      ] : [
        same('a² − b² = ' + F(a * a) + ' − ' + F(b * b) + ' = ' + F(dp.area))
      ]);
      KL.ui.clear(moveBtn).appendChild(bi(st.moved ? { vi: 'Đặt lại như cũ', en: 'Put it back' } : { vi: 'Xoay mảnh dưới, ghép sang phải', en: 'Turn the lower piece, move it right' }));
      say(st.moved
        ? { vi: 'Mảnh xanh ngọc đã xoay và ghép sang phải. Hình chữ nhật dài ' + (a + b) + ', rộng ' + (a - b) + ', vẫn đúng ' + F(dp.area) + ' ô như chữ L.', en: 'The teal piece was turned and moved to the right. The rectangle is ' + (a + b) + ' long and ' + (a - b) + ' wide, still exactly ' + F(dp.area) + ' cells, like the L.' }
        : { vi: 'Hình vuông cạnh ' + a + ' bị cắt góc vuông cạnh ' + b + '. Phần còn lại hình chữ L có ' + F(dp.area) + ' ô. Bấm nút để cắt ghép.', en: 'A corner square of side ' + b + ' was cut from the square of side ' + a + '. The L that is left has ' + F(dp.area) + ' cells. Press the button to cut and move.' });
      if (st.moved && !doneTasks['cut-move']) { doneTasks['cut-move'] = true; ctx.done('cut-move'); }
    }

    function drawMental() {
      var m = model.MENTAL[st.mental], F = fmt, r;
      if (m.kind === 'square') {
        r = model.mentalSquare(m.n);
        var plus = r.d > 0, d = Math.abs(r.d), op = plus ? ' + ' : ' − ';
        values([
          same(m.n + ' = ' + r.base + op + d),
          same(m.n + '² = ' + r.base + '²' + op + '2 · ' + r.base + ' · ' + d + ' + ' + d + '²'),
          same('= ' + F(r.parts[0]) + op + F(Math.abs(r.parts[1])) + ' + ' + F(r.parts[2]) + ' = ' + F(r.total))
        ]);
        say(plus
          ? { vi: m.n + ' hơn ' + r.base + ' là ' + d + ', nên dùng (a + b)² với a = ' + r.base + ', b = ' + d + '.', en: m.n + ' is ' + d + ' more than ' + r.base + ', so use (a + b)² with a = ' + r.base + ', b = ' + d + '.' }
          : { vi: m.n + ' kém ' + r.base + ' là ' + d + ', nên dùng (a − b)² với a = ' + r.base + ', b = ' + d + '. Nhớ: trừ 2ab nhưng cộng b².', en: m.n + ' is ' + d + ' less than ' + r.base + ', so use (a − b)² with a = ' + r.base + ', b = ' + d + '. Remember: minus 2ab but plus b².' });
        seenMental[m.n] = true;
      } else {
        r = model.mentalProduct(m.x, m.y);
        values([
          same(m.x + ' · ' + m.y + ' = (' + r.mid + ' − ' + r.d + ')(' + r.mid + ' + ' + r.d + ')'),
          same('= ' + r.mid + '² − ' + r.d + '² = ' + F(r.parts[0]) + ' − ' + F(r.parts[1]) + ' = ' + F(r.value))
        ]);
        say({ vi: m.x + ' và ' + m.y + ' cách đều ' + r.mid + '. Dùng a² − b² = (a + b)(a − b) với a = ' + r.mid + ', b = ' + r.d + '.', en: m.x + ' and ' + m.y + ' are the same distance from ' + r.mid + '. Use a² − b² = (a + b)(a − b) with a = ' + r.mid + ', b = ' + r.d + '.' });
        seenMental['p' + m.x] = true;
      }
      var keys = Object.keys(seenMental);
      if (keys.length >= 2 && keys.some(function (k) { return k.charAt(0) === 'p'; }) && !doneTasks['mental']) { doneTasks['mental'] = true; ctx.done('mental'); }
    }

    function redrawAll() {
      segs.forEach(function (g) { g.redraw(); });
      S.clear(svg);
      var mental = st.mode === 'mental';
      svg.style.display = mental ? 'none' : '';
      abRow.hidden = mental; mentalRow.hidden = !mental; moveGroup.hidden = st.mode !== 'diff';
      var side = st.mode === 'plus' || st.mode === 'diff' ? st.a + st.b : st.a, tall = st.mode === 'diff' ? (st.moved ? st.a - st.b : st.a) : side;
      svg.setAttribute('viewBox', '0 0 340 ' + (Y0 + tall * unit(side) + 14));
      if (st.mode === 'plus') drawPlus();
      else if (st.mode === 'minus') drawMinus();
      else if (st.mode === 'diff') drawDiff();
      else drawMental();
    }
    redrawAll();
    return { destroy: function () {} };
  }
  squareLab.model = model;

  KL.registerWidget('m8-identities/square-lab', squareLab);
})(typeof window !== 'undefined' ? window : globalThis);
