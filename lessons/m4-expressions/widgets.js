/* [Opus] m4-expressions widgets: "value-machine" = choose an expression with letters, change a, b, c with +/- buttons,
 * see the numbers put in and the calculation step by step (brackets first; multiply, divide before add, subtract).
 * Square and rectangle modes draw the shape on a grid (1 square = 1 cm) and show its perimeter.
 * Pure model: KL.widgets['m4-expressions/value-machine'].model (no DOM; the lesson pictures use its string helpers too).
 * Counted classes in the pictures: <circle class="apple">, <path class="bag" data-letter>, <rect class="cell">,
 * <g class="match"> (one matchstick), <g class="match-row" data-n>, <path class="edge-on"> / <path class="edge-off"> (perimeter sides). */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b', ORANGE = '#ea580c', DORANGE = '#c2410c', RED = '#dc2626';
  var SACK = '#f6dcae', SACK_EDGE = '#92400e', APPLE = '#ef4444', APPLE_EDGE = '#991b1b', LEAF = '#16a34a';
  var CELL = '#ddd6fe', CELL_EDGE = '#7c3aed', WOOD = '#f59e0b', HEAD = '#dc2626';
  var LETTER_INK = { a: '#2563eb', b: '#7c3aed', c: '#0d9488', n: '#c2410c' };
  var MIN = 1, MAX = 10;

  /* The expressions offered by the machine. text uses the SGK signs: × for multiply, : for divide, − for minus. */
  var EXPRS = [
    { id: 'five-plus-a', text: '5 + a', pic: 'bags' },
    { id: 'a-plus-b', text: 'a + b', pic: 'bags' },
    { id: 'a-plus-b-plus-c', text: 'a + b + c', pic: 'bags' },
    { id: 'square', text: 'a × 4', pic: 'square' },
    { id: 'rect', text: '(a + b) × 2', pic: 'rect' },
    { id: 'rect-no-brackets', text: 'a + b × 2', pic: 'fence' }
  ];
  var OPS = { '+': 1, '−': 1, '×': 2, ':': 2 };

  function exprText(idOrText) {
    for (var i = 0; i < EXPRS.length; i++) if (EXPRS[i].id === idOrText) return EXPRS[i].text;
    return String(idOrText);
  }
  /** '(a + b) × 2' -> ['(', 'a', '+', 'b', ')', '×', 2]. Accepts - * x ÷ / as − × × : :. */
  function tokenize(text) {
    var out = [], s = String(text), i = 0;
    while (i < s.length) {
      var ch = s.charAt(i);
      if (/\s/.test(ch)) { i++; continue; }
      if (/[0-9]/.test(ch)) { var j = i; while (j < s.length && /[0-9]/.test(s.charAt(j))) j++; out.push(Number(s.slice(i, j))); i = j; continue; }
      if (/[a-wyz]/.test(ch)) { out.push(ch); i++; continue; }
      if (ch === '-') ch = '−';
      if (ch === '*' || ch === 'x') ch = '×';
      if (ch === '÷' || ch === '/') ch = ':';
      if (OPS[ch] || ch === '(' || ch === ')') { out.push(ch); i++; continue; }
      throw new Error('m4-expressions: cannot read "' + ch + '" in ' + text);
    }
    return out;
  }
  function isLetter(t) { return typeof t === 'string' && /^[a-z]$/.test(t); }
  function format(tokens) {
    return tokens.map(String).join(' ').replace(/\( /g, '(').replace(/ \)/g, ')');
  }
  function apply(x, op, y) {
    if (op === '+') return x + y;
    if (op === '−') return x - y;
    if (op === '×') return x * y;
    return x / y;
  }
  /* One calculation: innermost brackets first; inside them (or in the whole line) the first × or : from the left,
   * otherwise the first + or −. Brackets around a single number are dropped at once. */
  function reduceOnce(tk) {
    var close = tk.indexOf(')'), lo = 0, hi = tk.length, open = -1, i;
    if (close >= 0) { open = tk.lastIndexOf('(', close); lo = open + 1; hi = close; }
    var at = -1;
    for (i = lo; i < hi; i++) if (OPS[tk[i]] === 2) { at = i; break; }
    if (at < 0) for (i = lo; i < hi; i++) if (OPS[tk[i]] === 1) { at = i; break; }
    if (at < 0) throw new Error('m4-expressions: nothing to calculate in ' + format(tk));
    var op = tk[at], v = apply(tk[at - 1], op, tk[at + 1]);
    var next = tk.slice(0, at - 1).concat([v], tk.slice(at + 2));
    if (open >= 0 && next[open] === '(' && next[open + 2] === ')') next = next.slice(0, open).concat([next[open + 1]], next.slice(open + 3));
    return { tokens: next, op: op, kind: open >= 0 ? 'brackets' : (OPS[op] === 2 ? 'muldiv' : 'addsub') };
  }
  function lettersOf(idOrText) {
    var seen = [];
    tokenize(exprText(idOrText)).forEach(function (t) { if (isLetter(t) && seen.indexOf(t) < 0) seen.push(t); });
    return seen;
  }

  var model = {
    EXPRS: EXPRS, MIN: MIN, MAX: MAX, LETTER_INK: LETTER_INK,
    tokenize: tokenize, format: format, lettersOf: lettersOf, exprText: exprText,
    /** The expression id (or any expression text) after putting the numbers in: substitute('rect', {a:6,b:3}) = '(6 + 3) × 2'. */
    substitute: function (idOrText, vars) {
      return format(tokenize(exprText(idOrText)).map(function (t) {
        if (!isLetter(t)) return t;
        if (!vars || typeof vars[t] !== 'number' || !isFinite(vars[t])) throw new Error('m4-expressions: no number for ' + t);
        return vars[t];
      }));
    },
    /** Every line of the calculation with what was done: [{ text, kind }], kind = 'start' | 'substitute' | 'brackets' | 'muldiv' | 'addsub'. */
    trace: function (idOrText, vars) {
      var text = exprText(idOrText), tk = tokenize(text), out = [{ text: format(tk), kind: 'start' }];
      if (tk.some(isLetter)) { tk = tokenize(model.substitute(text, vars)); out.push({ text: format(tk), kind: 'substitute' }); }
      var guard = 0;
      while (tk.length > 1 && guard++ < 50) {
        var r = reduceOnce(tk);
        tk = r.tokens;
        out.push({ text: format(tk), kind: r.kind, op: r.op });
      }
      return out;
    },
    /** steps('rect', {a: 5, b: 3}) = ['(a + b) × 2', '(5 + 3) × 2', '8 × 2', '16']. */
    steps: function (idOrText, vars) { return model.trace(idOrText, vars).map(function (s) { return s.text; }); },
    /** The value of the expression for these numbers. */
    evaluate: function (idOrText, vars) {
      var t = model.trace(idOrText, vars);
      return Number(t[t.length - 1].text);
    },
    /** The whole calculation on one line, SGK style: '(a + b) × 2 = (5 + 3) × 2 = 8 × 2 = 16'. */
    line: function (idOrText, vars) { return model.steps(idOrText, vars).join(' = '); },
    perimeterSquare: function (a) { return model.evaluate('square', { a: a }); },
    perimeterRect: function (a, b) { return model.evaluate('rect', { a: a, b: b }); },
    /** Matchsticks for n squares joined in a row: the first stick, then 3 more for every square: 1 + n × 3. */
    matches: function (n) { return model.evaluate('1 + n × 3', { n: n }); },
    /** a + b × 2 on a rectangle a wide, b tall: the top side and the two short sides, i.e. one long side is missing. */
    fenceSides: function (a, b) { return { top: a, left: b, right: b, bottom: 0, total: model.evaluate('rect-no-brackets', { a: a, b: b }) }; },
    clamp: function (v) { return Math.max(MIN, Math.min(MAX, v)); },

    /* ---------- STRING pictures (shared by the widget and the lesson) ---------- */
    /** One apple: exactly ONE <circle class="apple">. */
    appleSvg: function (x, y, r) {
      r = r || 9;
      return '<circle class="apple" cx="' + +x.toFixed(1) + '" cy="' + +y.toFixed(1) + '" r="' + r + '" fill="' + APPLE + '" stroke="' + APPLE_EDGE + '" stroke-width="1.5"/>' +
        '<path d="M' + +x.toFixed(1) + ',' + +(y - r).toFixed(1) + ' q' + (r * 0.5).toFixed(1) + ',-' + (r * 0.7).toFixed(1) + ' ' + (r * 0.9).toFixed(1) + ',-' + (r * 0.4).toFixed(1) + '" fill="none" stroke="' + LEAF + '" stroke-width="2.5" stroke-linecap="round"/>';
    },
    /** k apples in a tidy heap centred on (cx, cy). Exactly k apples. */
    applesSvg: function (cx, cy, k, gap, r) {
      return KL.svg.heap(cx, cy, k, function (x, y) { return model.appleSvg(x, y, r || 8.5); }, gap || 20);
    },
    /** A sack with a round tag carrying the letter. count = null: closed, a big "?" inside; a number: open, that many apples inside.
     *  Centred on (cx, cy); about 112 wide, from cy - 86 (top of the tag) to cy + 62. o.scale shrinks it around (cx, cy). */
    bagSvg: function (cx, cy, letter, count, o) {
      o = o || {};
      var k = o.scale || 1, open = count != null, ink = LETTER_INK[letter] || INK;
      var s = '<g transform="translate(' + cx + ' ' + cy + ')' + (k !== 1 ? ' scale(' + k + ')' : '') + '">';
      s += '<path d="M-6,-62 L-12,-40 M6,-62 L12,-40" stroke="' + SACK_EDGE + '" stroke-width="2"/>';   // string of the tag
      s += '<path class="bag" data-letter="' + letter + '" d="M-40,-36 C-72,0 -64,50 -46,57 Q0,70 46,57 C64,50 72,0 40,-36 Z" fill="' + SACK + '" stroke="' + SACK_EDGE + '" stroke-width="3" stroke-linejoin="round"/>';
      if (open) s += '<ellipse cx="0" cy="-36" rx="40" ry="9" fill="#d6a76a" stroke="' + SACK_EDGE + '" stroke-width="3"/>';
      else s += '<path d="M-40,-36 Q0,-24 40,-36" fill="none" stroke="' + SACK_EDGE + '" stroke-width="3"/><rect x="-18" y="-44" width="36" height="9" rx="4" fill="#b45309"/>';
      s += '<circle cx="0" cy="-66" r="20" fill="#fff" stroke="' + ink + '" stroke-width="3"/>' +
        '<text x="0" y="-56" text-anchor="middle" font-size="30" font-weight="800" font-style="italic" fill="' + ink + '">' + letter + '</text>';
      if (open) s += model.applesSvg(0, 18, count);
      else s += '<text x="0" y="30" text-anchor="middle" font-size="48" font-weight="800" fill="' + MUTED + '">?</text>';
      return s + '</g>';
    },
    /** w × h unit squares (<rect class="cell">) from (x, y); o.border: 'all' (perimeter in orange), 'fence' (top + left + right in orange,
     *  bottom dashed red: what a + b × 2 measures), 'none'. Orange sides are <path class="edge-on">, the missing side <path class="edge-off">. */
    gridSvg: function (x, y, cell, w, h, o) {
      o = o || {};
      var s = '', r, c, W = w * cell, H = h * cell;
      for (r = 0; r < h; r++) for (c = 0; c < w; c++) s += '<rect class="cell" x="' + (x + c * cell) + '" y="' + (y + r * cell) + '" width="' + cell + '" height="' + cell + '" fill="' + CELL + '" stroke="' + CELL_EDGE + '" stroke-width="1.5"/>';
      function side(cls, x1, y1, x2, y2, color, dash) {
        return '<path class="' + cls + '" d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + color + '" stroke-width="6" stroke-linecap="round"' + (dash ? ' stroke-dasharray="8 8"' : '') + '/>';
      }
      if (o.border === 'all' || o.border === 'fence') {
        s += side('edge-on', x, y, x + W, y, ORANGE) + side('edge-on', x, y, x, y + H, ORANGE) + side('edge-on', x + W, y, x + W, y + H, ORANGE);
        s += o.border === 'all' ? side('edge-on', x, y + H, x + W, y + H, ORANGE) : side('edge-off', x, y + H, x + W, y + H, RED, true);
      }
      return s;
    },
    /** A rectangle w × h of unit squares fitted in the box {x, y, w, h} (cell at most o.maxCell), with side labels.
     *  o.top / o.left: label strings for the top and left sides; o.bottom / o.right too when given. Returns { svg, x, y, W, H, cell }. */
    shapeSvg: function (w, h, box, o) {
      o = o || {};
      var cell = Math.min(o.maxCell || 30, Math.floor(box.w / w), Math.floor(box.h / h)), W = w * cell, H = h * cell;
      var x = Math.round(box.x + (box.w - W) / 2), y = Math.round(box.y + (box.h - H) / 2);
      var s = model.gridSvg(x, y, cell, w, h, { border: o.border || 'all' }), size = o.size || 22, col = o.color || DORANGE;
      function lab(px, py, txt, anchor) {   // a single letter is drawn in its own colour, in italics
        var letter = /^[a-z]$/.test(txt) && LETTER_INK[txt];
        return '<text x="' + px + '" y="' + py + '" text-anchor="' + anchor + '" font-size="' + size + '" font-weight="800"' + (letter ? ' font-style="italic"' : '') + ' fill="' + (letter || col) + '">' + txt + '</text>';
      }
      if (o.top) s += lab(x + W / 2, y - 12, o.top, 'middle');
      if (o.bottom) s += lab(x + W / 2, y + H + size + 6, o.bottom, 'middle');
      if (o.left) s += lab(x - 12, y + H / 2 + size * 0.35, o.left, 'end');
      if (o.right) s += lab(x + W + 12, y + H / 2 + size * 0.35, o.right, 'start');
      return { svg: s, x: x, y: y, W: W, H: H, cell: cell };
    },
    /** One matchstick from (x1, y1) to (x2, y2), red head at the end: exactly ONE <g class="match">. */
    matchSvg: function (x1, y1, x2, y2, color) {
      var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, inset = 5;
      var ax = +(x1 + ux * inset).toFixed(1), ay = +(y1 + uy * inset).toFixed(1), bx = +(x2 - ux * inset).toFixed(1), by = +(y2 - uy * inset).toFixed(1);
      return '<g class="match"><path d="M' + ax + ',' + ay + ' L' + bx + ',' + by + '" stroke="' + (color || WOOD) + '" stroke-width="6" stroke-linecap="round"/>' +
        '<circle cx="' + bx + '" cy="' + by + '" r="4.5" fill="' + HEAD + '"/></g>';
    },
    /** n squares of side L joined in a row from (x, y): the first (left) stick, then top, bottom and right of each square.
     *  Exactly matches(n) = 1 + n × 3 sticks. o.first: colour of the first stick; o.colors: colours used in turn for each group of 3. */
    matchRowSvg: function (n, x, y, L, o) {
      o = o || {};
      var s = '<g class="match-row" data-n="' + n + '">' + model.matchSvg(x, y + L, x, y, o.first || WOOD);
      for (var k = 0; k < n; k++) {
        var c = o.colors ? o.colors[k % o.colors.length] : WOOD, x0 = x + k * L, x1 = x0 + L;
        s += model.matchSvg(x0, y, x1, y, c) + model.matchSvg(x0, y + L, x1, y + L, c) + model.matchSvg(x1, y + L, x1, y, c);
      }
      return s + '</g>';
    },
    /** The widget picture (viewBox 400 × 250) for an expression and its numbers. */
    pictureSvg: function (id, vars) {
      var e = EXPRS.filter(function (x) { return x.id === id; })[0], s = '';
      if (!e) throw new Error('m4-expressions: unknown expression ' + id);
      if (e.pic === 'bags') {
        var parts = tokenize(e.text).filter(function (t) { return t !== '+'; }), n = parts.length;
        var xs = n === 2 ? [110, 290] : [62, 200, 338], k = n === 2 ? 1 : 0.8;   // three bags are drawn smaller so the + signs fit between them
        parts.forEach(function (p, i) {
          var cx = xs[i];
          if (typeof p === 'number') {
            s += model.applesSvg(cx, 134, p) + '<text x="' + cx + '" y="232" text-anchor="middle" font-size="30" font-weight="800" fill="' + INK + '">' + p + '</text>';
          } else {
            s += model.bagSvg(cx, 120, p, vars[p], { scale: k }) + '<text x="' + cx + '" y="232" text-anchor="middle" font-size="26" font-weight="800" fill="' + LETTER_INK[p] + '"><tspan font-style="italic">' + p + '</tspan> = ' + vars[p] + '</text>';
          }
          if (i < n - 1) s += '<text x="' + (xs[i] + xs[i + 1]) / 2 + '" y="136" text-anchor="middle" font-size="36" font-weight="800" fill="' + INK + '">+</text>';
        });
        return s;
      }
      var a = vars.a, b = e.pic === 'square' ? vars.a : vars.b;
      var o = { border: e.pic === 'fence' ? 'fence' : 'all', top: 'a = ' + a + ' cm', left: (e.pic === 'square' ? 'a = ' : 'b = ') + b + ' cm', maxCell: 30 };
      return model.shapeSvg(a, b, { x: 130, y: 40, w: 200, h: 200 }, o).svg;
    }
  };

  function valueMachine(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    var st = { expr: 'five-plus-a', vars: { a: 2, b: 4, c: 3 }, seenA: {}, done: {} };
    function mark(id) { if (!st.done[id]) { st.done[id] = true; ctx.done(id); } }
    KL.ui.addStyle('m4-expressions', '.ex4-lab .wk-seg button{min-height:46px;font-size:1rem}.ex4-vars{display:flex;flex-wrap:wrap;gap:.6rem 1.2rem;margin-top:.6rem}' +
      '.ex4-var{display:flex;align-items:center;gap:.5rem}.ex4-var[hidden]{display:none}.ex4-var .wk-btn{min-width:52px;min-height:52px;font-size:1.4rem;line-height:1}' +
      '.ex4-var .ex4-val{font-size:1.4rem;font-weight:900;min-width:4.2rem;text-align:center;font-style:normal}.ex4-var .ex4-val i{font-weight:900}' +
      '.ex4-line{font-size:1.3rem;font-weight:900;letter-spacing:.01em}.ex4-steps{margin:.5rem 0 0;padding-left:1.4rem}.ex4-steps li{margin:.15rem 0;font-weight:700}' +
      '.ex4-steps b{white-space:nowrap;font-size:1.1rem;margin-right:.6rem}.ex4-why{color:var(--muted);font-size:.85rem}');
    var wrap = h('div.ex4-lab');
    host.appendChild(wrap);

    var exprSeg = h('div.wk-seg', { role: 'group', 'data-role': 'expr' });
    wrap.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Chọn biểu thức', en: 'Choose an expression' }, 'span', 'wk-label'), exprSeg])]));
    var svg = S.create(400, 250, { alt: { vi: 'Hình của biểu thức: túi táo hoặc hình trên lưới ô vuông', en: 'Picture of the expression: bags of apples or a shape on a square grid' } });
    var g = S.el('g');
    svg.appendChild(g);
    wrap.appendChild(svg);

    var varBox = h('div.ex4-vars', { 'data-role': 'vars' }), rows = {};
    ['a', 'b', 'c'].forEach(function (L) {
      var val = h('span.ex4-val', { 'data-role': 'val-' + L });
      var minus = h('button.wk-btn', { type: 'button', 'data-role': 'minus-' + L, 'aria-label': 'bớt / less ' + L, onclick: function () { change(L, -1); } }, '−');
      var plus = h('button.wk-btn', { type: 'button', 'data-role': 'plus-' + L, 'aria-label': 'thêm / more ' + L, onclick: function () { change(L, 1); } }, '+');
      rows[L] = { box: h('div.ex4-var', null, [minus, val, plus]), val: val, minus: minus, plus: plus };
      varBox.appendChild(rows[L].box);
    });
    wrap.appendChild(varBox);
    var lineOut = h('div.wk-value.ex4-line', { 'data-role': 'line' });
    var stepsOut = h('ol.ex4-steps', { 'data-role': 'steps' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(h('div.wk-readout', null, [lineOut]));
    wrap.appendChild(stepsOut);
    wrap.appendChild(msg);

    function change(L, d) { st.vars[L] = model.clamp(st.vars[L] + d); draw(); }
    function drawExprs() {
      KL.ui.clear(exprSeg);
      EXPRS.forEach(function (e) {
        exprSeg.appendChild(h('button', { type: 'button', 'data-value': e.id, 'aria-pressed': st.expr === e.id ? 'true' : 'false',
          onclick: function () { st.expr = e.id; draw(); } }, h('span', { text: e.text })));
      });
    }
    var LABEL = {
      start: { vi: 'Biểu thức', en: 'Expression' },
      brackets: { vi: 'Tính trong ngoặc trước', en: 'Brackets first' },
      muldivFirst: { vi: 'Nhân, chia trước, cộng, trừ sau', en: 'Multiply or divide before adding' },
      calc: { vi: 'Tính', en: 'Work it out' }
    };
    function draw() {
      var e = EXPRS.filter(function (x) { return x.id === st.expr; })[0], used = model.lettersOf(e.id), v = st.vars;
      drawExprs();
      g.innerHTML = model.pictureSvg(e.id, v);
      ['a', 'b', 'c'].forEach(function (L) {
        var r = rows[L];
        r.box.hidden = used.indexOf(L) < 0;
        KL.ui.clear(r.val).appendChild(h('span', null, [h('i', { text: L }), ' = ' + v[L]]));
        r.minus.disabled = v[L] <= MIN; r.plus.disabled = v[L] >= MAX;
      });
      var tr = model.trace(e.id, v), value = Number(tr[tr.length - 1].text);
      KL.ui.clear(lineOut).appendChild(h('span', { text: tr.map(function (s) { return s.text; }).join(' = ') }));
      KL.ui.clear(stepsOut);
      tr.forEach(function (s, i) {
        var lab;
        if (s.kind === 'start') lab = LABEL.start;
        else if (s.kind === 'substitute') lab = { vi: 'Thay ' + used.map(function (L) { return L + ' = ' + v[L]; }).join(', '), en: 'Put in ' + used.map(function (L) { return L + ' = ' + v[L]; }).join(', ') };
        else if (s.kind === 'brackets') lab = LABEL.brackets;
        else if (s.kind === 'muldiv' && /[+−]/.test(s.text)) lab = LABEL.muldivFirst;
        else lab = LABEL.calc;
        if (i === tr.length - 1 && tr.length > 1) lab = { vi: lab.vi + ', ra giá trị của biểu thức', en: lab.en + ': the value of the expression' };
        stepsOut.appendChild(h('li', { 'data-kind': s.kind }, [h('b', { text: s.text }), bi(lab, 'span', 'ex4-why')]));
      });
      KL.ui.clear(msg).appendChild(bi(message(e, value)));
      if (e.id === 'five-plus-a') {
        st.seenA[v.a] = true;
        if (Object.keys(st.seenA).length >= 3 && !st.done['many-values']) { st.done['many-values'] = true; ctx.done('many-values'); }
      }
      if (e.id === 'rect' && v.a === 6 && v.b === 3 && !st.done['rect-16']) { st.done['rect-16'] = true; ctx.done('rect-16'); }
      if (e.id === 'rect-no-brackets' && v.a === 6 && v.b === 3 && !st.done['fence-11']) { st.done['fence-11'] = true; ctx.done('fence-11'); }
      if (e.id === 'square' && value === 24 && !st.done['square-24']) { st.done['square-24'] = true; ctx.done('square-24'); }
    }
    function message(e, value) {
      var v = st.vars;
      if (e.id === 'five-plus-a') return { vi: 'Túi a có ' + v.a + ' quả, nên 5 + a = ' + value + '. Con đổi a xem giá trị đổi theo thế nào.',
        en: 'Bag a holds ' + v.a + ', so 5 + a = ' + value + '. Change a and watch the value change.' };
      if (e.pic === 'bags') return { vi: 'Mỗi chữ là một túi. Thay số cho mọi chữ rồi mới tính: được ' + value + '.',
        en: 'Each letter is a bag. Put a number in for every letter, then work it out: ' + value + '.' };
      if (e.id === 'square') return { vi: 'Hình vuông có 4 cạnh bằng nhau, mỗi cạnh ' + v.a + ' cm. Chu vi P = a × 4 = ' + value + ' cm.',
        en: 'A square has 4 equal sides of ' + v.a + ' cm. Perimeter P = a × 4 = ' + value + ' cm.' };
      if (e.id === 'rect') return { vi: 'Chu vi hình chữ nhật P = (a + b) × 2 = ' + value + ' cm. Con đếm các cạnh ô vuông quanh viền cam cũng được ' + value + '.',
        en: 'Rectangle perimeter P = (a + b) × 2 = ' + value + ' cm. Count the square edges round the orange border: also ' + value + '.' };
      var full = model.perimeterRect(v.a, v.b);
      return { vi: 'a + b × 2 = ' + value + ', còn chu vi là ' + full + ' cm. Không có ngoặc thì nhân trước, nên chỉ tính 3 cạnh: hàng rào hở cạnh dưới.',
        en: 'a + b × 2 = ' + value + ', but the perimeter is ' + full + ' cm. With no brackets you multiply first, so only 3 sides count: the fence is open at the bottom.' };
    }
    draw();
    return { destroy: function () {} };
  }
  valueMachine.model = model;

  KL.registerWidget('m4-expressions/value-machine', valueMachine);
})(typeof window !== 'undefined' ? window : globalThis);
