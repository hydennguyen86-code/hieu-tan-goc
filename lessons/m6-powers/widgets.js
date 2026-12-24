/* [Opus] m6-powers widgets: "power-machine" has two modes.
 *   1. "Máy nhân đôi" (doubling machine): choose the base 2 or 3, press +1 / −1 on the exponent; the picture shows baseⁿ
 *      squares, the old ones blue and the new ones orange (each +1 adds one more factor: the picture doubles or triples).
 *      Before stepping to 2³, 2⁴ or 3², the child predicts the number of squares. Only the first prediction of a case counts:
 *      after a wrong one, or after seeing the picture without predicting, the case is locked until ANOTHER case is right.
 *      The machine stops at 2⁴ and 3², so that it never draws an answer of a later question.
 *   2. "Thứ tự phép tính" (order of operations): an expression whose operators are buttons. The child presses the
 *      operation to do first; the machine works it out and rewrites the line, or says why that operation must wait.
 *      "Work it out" tasks need a whole run with no wrong press and no hint since the start (or since "Làm lại").
 * Pure model (no DOM): KL.widgets['m6-powers/power-machine'].model. The lesson pictures use its string helpers too.
 * Tokens: numbers, '+', '−', '·', ':', '^' (power: base ^ exponent), brackets ( ) [ ] { }.
 * Counted classes in the pictures: <rect class="cell old"> / <rect class="cell new"> (one unit square each). */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', OLD_FILL = '#bfdbfe', OLD_EDGE = '#1d4ed8', NEW_FILL = '#fed7aa', NEW_EDGE = '#c2410c';
  var SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁺': '+', '⁻': '−', 'ⁿ': 'n', 'ᵐ': 'm' };
  var TO_SUP = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
  var LEVEL = { '^': 3, '·': 2, ':': 2, '+': 1, '−': 1 };
  var OPEN = { '(': ')', '[': ']', '{': '}' }, CLOSE = { ')': '(', ']': '[', '}': '{' };
  var MAXN = { 2: 4, 3: 2 };   // the doubling machine draws at most 2⁴ = 16 or 3² = 9 squares

  /* The expressions of the order mode (SGK signs: · multiply, : divide, − minus; brackets ( ) then [ ] then { }). */
  var EXPRS = ['20 − 3 · 4', '3 · 2²', '(3 · 2)²', '100 : 5 · 2', '25 − 4 · 3 + 2²', '[18 − (2 + 1)²] : 3'];
  /* The predictions, in button order. The right one stands at a different place in each case. */
  var CASES = [
    { key: '2^3', base: 2, n: 3, choices: [6, 8, 9], task: 'two-cubed' },
    { key: '2^4', base: 2, n: 4, choices: [8, 10, 16], task: 'double-32' },
    { key: '3^2', base: 3, n: 2, choices: [9, 6, 8] }
  ];

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function isNum(t) { return typeof t === 'number' && isFinite(t); }
  /** 3 -> '³', 10 -> '¹⁰'. */
  function sup(n) { return String(n).split('').map(function (d) { return TO_SUP[+d]; }).join(''); }
  /** Numbers written as in SGK: groups of three digits with a space (1 024, 10 000). */
  function fmtNum(n) {
    var s = String(n);
    return Math.abs(n) >= 1000 && /^\d+$/.test(s) ? s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : s;
  }

  /** '[18 − (2 + 1)²] : 3' -> ['[', 18, '−', '(', 2, '+', 1, ')', '^', 2, ']', ':', 3]. Also reads - * x × . / ÷ ^. */
  function tokenize(text) {
    if (Array.isArray(text)) return text.slice();
    var out = [], s = String(text), i = 0;
    while (i < s.length) {
      var ch = s.charAt(i), j;
      if (/\s/.test(ch)) { i++; continue; }
      if (/[0-9]/.test(ch)) { j = i; while (j < s.length && /[0-9]/.test(s.charAt(j))) j++; out.push(Number(s.slice(i, j))); i = j; continue; }
      if (TO_SUP.indexOf(ch) >= 0) {
        j = i; while (j < s.length && TO_SUP.indexOf(s.charAt(j)) >= 0) j++;
        out.push('^', Number(s.slice(i, j).split('').map(function (c) { return SUP[c]; }).join(''))); i = j; continue;
      }
      if (ch === '-') ch = '−';
      if (ch === '*' || ch === 'x' || ch === '×' || ch === '.') ch = '·';
      if (ch === '/' || ch === '÷') ch = ':';
      if (LEVEL[ch] || OPEN[ch] || CLOSE[ch]) { out.push(ch); i++; continue; }
      throw new Error('m6-powers: cannot read "' + ch + '" in ' + text);
    }
    return out;
  }
  /** Tokens back to text: [3, '·', 2, '^', 2] -> '3 · 2²'. */
  function format(tokens) {
    var tk = tokenize(tokens), s = '', prev = null;
    for (var i = 0; i < tk.length; i++) {
      var t = tk[i], piece, isSup = false;
      if (t === '^') { piece = sup(tk[i + 1]); i++; isSup = true; }
      else piece = isNum(t) ? fmtNum(t) : t;
      if (prev !== null && !OPEN[prev] && !CLOSE[t] && !isSup) s += ' ';
      s += piece;
      prev = isSup ? 0 : t;
    }
    return s;
  }
  function pow(a, n) {
    if (!(n >= 0) || Math.floor(n) !== n) throw new Error('m6-powers: the exponent must be a natural number');
    if (a === 0 && n === 0) throw new Error('m6-powers: 0⁰ is not defined');
    var v = 1;
    for (var i = 0; i < n; i++) v *= a;
    return v;
  }
  function applyOp(x, op, y) {
    if (op === '^') return pow(x, y);
    if (op === '·') return x * y;
    if (op === ':') return x / y;
    if (op === '+') return x + y;
    return x - y;
  }
  /** Innermost bracket groups (no bracket inside), left to right: [[open, close], ...]. */
  function groups(tk) {
    var stack = [], out = [];
    for (var i = 0; i < tk.length; i++) {
      if (OPEN[tk[i]]) stack.push(i);
      else if (CLOSE[tk[i]]) {
        var o = stack.pop(), inner = true;
        if (o == null || tk[o] !== CLOSE[tk[i]]) throw new Error('m6-powers: brackets do not match in ' + format(tk));
        for (var j = o + 1; j < i; j++) if (OPEN[tk[j]] || CLOSE[tk[j]]) inner = false;
        if (inner) out.push([o, i]);
      }
    }
    if (stack.length) throw new Error('m6-powers: a bracket is not closed in ' + format(tk));
    return out;
  }
  /** Do the operation at index i; a bracket left around a single number disappears. */
  function reduce(tokens, i) {
    var tk = tokenize(tokens), op = tk[i];
    if (!LEVEL[op] || !isNum(tk[i - 1]) || !isNum(tk[i + 1])) throw new Error('m6-powers: cannot work out token ' + i + ' of ' + format(tk));
    var next = tk.slice(0, i - 1).concat([applyOp(tk[i - 1], op, tk[i + 1])], tk.slice(i + 2)), p = i - 1;
    while (p > 0 && OPEN[next[p - 1]] && next[p + 1] === OPEN[next[p - 1]]) { next.splice(p + 1, 1); next.splice(p - 1, 1); p--; }
    return next;
  }
  /** Index of the operation to do first: leftmost innermost bracket; inside it powers, then · and :, then + and −, each from the left. -1 when done. */
  function nextStep(tokens) {
    var tk = tokenize(tokens), gs = groups(tk), lo = 0, hi = tk.length, best = -1, i;
    if (gs.length) { lo = gs[0][0] + 1; hi = gs[0][1]; }
    for (i = lo; i < hi; i++) if (LEVEL[tk[i]] && (best < 0 || LEVEL[tk[i]] > LEVEL[tk[best]])) best = i;
    return best;
  }
  function evaluate(tokens) {
    var tk = tokenize(tokens), guard = 0;
    while (tk.length > 1 && guard++ < 100) tk = reduce(tk, nextStep(tk));
    if (tk.length !== 1 || !isNum(tk[0])) throw new Error('m6-powers: cannot evaluate ' + format(tokens));
    return tk[0];
  }
  /** May the child do the operation at index i now? { ok, reason, kind, tokens }.
   *  reason: 'ok' | 'not-op' | 'bracket' (a bracket must be worked out first) | 'power' (a power waits in the same part) |
   *  'muldiv' (a · or : waits) | 'leftright' (same level, but the one on the left must go first: the value would change).
   *  Two operations of the same level that do not touch (2 · 3 + 4 · 5) may be done in either order. */
  function check(tokens, i) {
    var tk = tokenize(tokens), op = tk[i], gs = groups(tk), lo = 0, hi = tk.length, inside = false, max = 0, j;
    if (!LEVEL[op]) return { ok: false, reason: 'not-op' };
    if (gs.length) {
      gs.forEach(function (g) { if (g[0] < i && i < g[1]) { lo = g[0] + 1; hi = g[1]; inside = true; } });
      if (!inside) return { ok: false, reason: 'bracket' };
    }
    for (j = lo; j < hi; j++) if (LEVEL[tk[j]]) max = Math.max(max, LEVEL[tk[j]]);
    if (LEVEL[op] < max) return { ok: false, reason: max === 3 ? 'power' : 'muldiv' };
    var after = reduce(tk, i), val = applyOp(tk[i - 1], op, tk[i + 1]), same;
    // Lớp 6 only has natural numbers: a reorder that gives a negative or a fraction (4 − 6, 3 : 6) is wrong even if the end value matches.
    if (!(Number.isInteger(val) && val >= 0)) return { ok: false, reason: 'leftright' };
    try { same = Math.abs(evaluate(after) - evaluate(tk)) <= 1e-9; } catch (e) { same = false; } // 64 : (12 − 12) cannot be worked out
    if (!same) return { ok: false, reason: 'leftright' };
    return { ok: true, reason: 'ok', kind: inside ? 'brackets' : levelKind(op), op: op, tokens: after };
  }
  function levelKind(op) { return op === '^' ? 'power' : LEVEL[op] === 2 ? 'muldiv' : 'addsub'; }
  /** Every line of the calculation, the SGK way: steps('3 · 2²') = ['3 · 2²', '3 · 4', '12']. */
  function steps(tokens) {
    var tk = tokenize(tokens), out = [format(tk)], guard = 0;
    while (tk.length > 1 && guard++ < 100) { tk = reduce(tk, nextStep(tk)); out.push(format(tk)); }
    return out;
  }
  function caseOf(base, n) { return CASES.filter(function (c) { return c.base === base && c.n === n; })[0] || null; }
  /** Rules of the prediction game, no screen. A case is open (null), waiting ({ pick }), or used ({ pick, ok }; pick null = the
   *  picture was seen without a prediction). A case that is right at the first prediction opens the wrong ones again. */
  function newGame() {
    var state = {};
    function reset() { CASES.forEach(function (c) { state[c.key] = null; }); }
    reset();
    return {
      get: function (key) { return state[key]; },
      /** the first press is the prediction; it stays until the picture is seen */
      guess: function (key, val) { if (state[key]) return false; state[key] = { pick: val, ok: null }; return true; },
      /** the picture of the case appears: returns true / false for a prediction, null when nothing is counted */
      see: function (key) {
        var c = CASES.filter(function (x) { return x.key === key; })[0], s = state[key];
        if (s && s.ok !== null) return null;
        var pick = s ? s.pick : null, ok = pick === pow(c.base, c.n);
        if (ok) CASES.forEach(function (x) { if (state[x.key] && state[x.key].ok === false) state[x.key] = null; });
        state[key] = { pick: pick, ok: ok };
        return pick === null ? null : ok;
      },
      /** is there a case that can still be predicted? */
      open: function () { return CASES.some(function (c) { return !state[c.key] || state[c.key].ok === null; }); },
      reset: reset
    };
  }
  /** The doubling picture: baseⁿ squares as a rectangle base^⌊n/2⌋ rows × base^⌈n/2⌉ columns; the previous picture is the top-left part. */
  function layout(base, n) {
    var rows = pow(base, Math.floor(n / 2)), cols = pow(base, Math.ceil(n / 2));
    var prev = n === 0 ? { rows: 0, cols: 0, count: 0 } : layout(base, n - 1);
    return { rows: rows, cols: cols, count: rows * cols, prev: { rows: prev.rows, cols: prev.cols, count: prev.count } };
  }

  var model = {
    EXPRS: EXPRS, MAXN: MAXN, CASES: CASES, caseOf: caseOf, newGame: newGame, LEVEL: LEVEL, SUP: SUP,
    sup: sup, fmtNum: fmtNum, tokenize: tokenize, format: format,
    /** aⁿ = a · a · … · a (n factors); a¹ = a; a⁰ = 1 for a ≠ 0. */
    pow: pow,
    /** aᵐ · aⁿ = aᵐ⁺ⁿ: the exponent of the product. */
    mulSame: function (m, n) { return m + n; },
    /** aᵐ : aⁿ = aᵐ⁻ⁿ (a ≠ 0, m ≥ n): the exponent of the quotient. */
    divSame: function (m, n) { if (m < n) throw new Error('m6-powers: m must be at least n'); return m - n; },
    /** '2 · 2 · 2' for (2, 3); '2' for n = 1; '1' for n = 0. */
    product: function (a, n) { if (n === 0) return '1'; var p = []; for (var i = 0; i < n; i++) p.push(String(a)); return p.join(' · '); },
    groups: groups, reduce: reduce, nextStep: nextStep, evaluate: evaluate, check: check, steps: steps, layout: layout,
    /** The whole calculation on one line: '3 · 2² = 3 · 4 = 12'. */
    line: function (tokens) { return steps(tokens).join(' = '); },

    /* ---------- STRING pictures (shared by the widget and the lesson) ---------- */
    /** A formula as ONE <text>: superscript characters (² ³ ⁿ ᵐ ⁺ ⁻ …) become raised small tspans; single letters are italic.
     *  parts: a string, or [[text, colour], ...]. o: { fill, weight, cls }. */
    mathSvg: function (x, y, parts, size, anchor, o) {
      o = o || {};
      if (typeof parts === 'string') parts = [[parts, o.fill || INK]];
      var supSize = Math.round(size * 0.62), rise = Math.round(size * 0.42), raised = false, inner = '';
      parts.forEach(function (p) {
        var str = p[0], color = p[1] || INK, i = 0;
        while (i < str.length) {
          var isSup = Object.prototype.hasOwnProperty.call(SUP, str.charAt(i)), j = i;
          while (j < str.length && Object.prototype.hasOwnProperty.call(SUP, str.charAt(j)) === isSup) j++;
          var run = str.slice(i, j), attrs = ' fill="' + color + '"', body;
          if (isSup) {
            attrs += ' font-size="' + supSize + '"';
            if (!raised) { attrs += ' dy="' + (-rise) + '"'; raised = true; }
            body = esc(run.split('').map(function (c) { return SUP[c]; }).join(''));
          } else {
            if (raised) { attrs += ' dy="' + rise + '"'; raised = false; }
            body = esc(run).replace(/(^|[^A-Za-z&])([a-z])(?![A-Za-z;])/g, '$1<tspan font-style="italic">$2</tspan>');
          }
          inner += '<tspan' + attrs + '>' + body + '</tspan>';
          i = j;
        }
      });
      return '<text' + (o.cls ? ' class="' + o.cls + '"' : '') + ' x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + size +
        '" font-weight="' + (o.weight || 800) + '">' + inner + '</text>';
    },
    /** baseⁿ unit squares fitted in box {x, y, w, h} (cell at most o.maxCell); exactly baseⁿ <rect class="cell ...">.
     *  The squares of base^(n−1) are "old" (blue), the rest "new" (orange); o.plain: all blue. Returns { svg, x, y, W, H, cell }. */
    powerGridSvg: function (base, n, box, o) {
      o = o || {};
      var L = layout(base, n), cell = Math.min(o.maxCell || 40, Math.floor(box.w / L.cols), Math.floor(box.h / L.rows));
      var W = L.cols * cell, H = L.rows * cell, x = Math.round(box.x + (box.w - W) / 2), y = Math.round(box.y + (box.h - H) / 2), s = '';
      for (var r = 0; r < L.rows; r++) for (var c = 0; c < L.cols; c++) {
        var isNew = !o.plain && !(r < L.prev.rows && c < L.prev.cols);
        s += '<rect class="cell ' + (isNew ? 'new' : 'old') + '" x="' + (x + c * cell) + '" y="' + (y + r * cell) + '" width="' + cell + '" height="' + cell +
          '" fill="' + (isNew ? NEW_FILL : (o.fill || OLD_FILL)) + '" stroke="' + (isNew ? NEW_EDGE : (o.edge || OLD_EDGE)) + '" stroke-width="' + (cell >= 14 ? 2 : 1.2) + '"/>';
      }
      return { svg: s, x: x, y: y, W: W, H: H, cell: cell };
    }
  };

  /* ---------------- the widget ---------------- */
  function powerMachine(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    var st = {
      mode: 'double', base: 2, n: 0, last: 0,
      result: null,   // set by the last “+ 1”: { ok: true | false | null } for the case just shown
      expr: 0, tokens: tokenize(EXPRS[0]), hist: [], wrong: 0, hinted: false, hint: -1, bad: -1, note: null
    };
    var game = newGame();
    KL.ui.addStyle('m6-powers', '.pw-lab .wk-seg button{min-height:46px;font-size:1rem}.pw-pane[hidden]{display:none}' +
      '.pw-row{display:flex;flex-wrap:wrap;gap:.6rem;align-items:center;margin-top:.6rem}.pw-row .wk-btn{min-height:50px;min-width:50px;font-size:1.05rem;padding:.3rem .9rem}' +
      '.pw-predict{margin-top:.6rem;padding:.65rem .8rem;border-radius:12px;background:#eff6ff;border:2px solid #93c5fd}' +
      '.pw-predict[hidden],.pw-row .wk-btn[hidden],.pw-predict .wk-seg[hidden]{display:none}.pw-predict .wk-seg{margin-top:.4rem}.pw-predict .wk-seg button{min-width:72px}'+
      '.pw-predict button[aria-disabled="true"]:not([aria-pressed="true"]){opacity:.55;cursor:default}.pw-formula{font-size:1.45rem;font-weight:900;margin-top:.5rem;line-height:1.5}.pw-formula sup{font-size:.65em}' +
      '.pw-expr{display:flex;flex-wrap:wrap;align-items:center;gap:.25rem;font-size:1.9rem;font-weight:900;margin:.6rem 0;min-height:3.4rem}' +
      '.pw-expr .pw-num{padding:0 .1rem}.pw-expr .pw-br{color:#7c3aed;padding:0 .05rem}' +
      '.pw-expr button.pw-op{min-width:52px;min-height:52px;font-size:1.6rem;font-weight:900;border-radius:12px;border:3px solid #2563eb;background:#eff6ff;color:#1e293b;cursor:pointer;padding:0 .5rem}' +
      '.pw-expr button.pw-op sup{font-size:.62em}.pw-expr button.pw-hint{border-color:#16a34a;background:#dcfce7}' +
      '.pw-expr button.pw-bad{border-color:#dc2626;background:#fee2e2}.pw-done{color:#15803d}' +
      '.pw-hist{margin:.4rem 0 0;padding-left:1.4rem}.pw-hist li{margin:.15rem 0;font-weight:700}.pw-hist b{font-size:1.15rem;margin-right:.6rem;white-space:nowrap}' +
      '.pw-why{color:var(--muted);font-size:.85rem}.pw-msg-bad{color:#b91c1c}');
    var wrap = h('div.pw-lab');
    host.appendChild(wrap);

    function seg(role, options, get, set) {
      var buttons = options.map(function (o) {   // made once and only repainted, so the keyboard focus stays on them
        return h('button', { type: 'button', 'data-value': String(o.value), onclick: function () { set(o.value); draw(); } },
          typeof o.label === 'string' ? h('span', { text: o.label }) : bi(o.label));
      });
      function draw() { buttons.forEach(function (b, i) { b.setAttribute('aria-pressed', String(get() === options[i].value)); }); }
      draw();
      return h('div.wk-seg', { role: 'group', 'data-role': role }, buttons);
    }
    function supHtml(text) {   // '3 · 2²' -> nodes with <sup>
      var out = [], buf = '', i = 0;
      while (i < text.length) {
        var ch = text.charAt(i);
        if (Object.prototype.hasOwnProperty.call(SUP, ch)) {
          if (buf) { out.push(buf); buf = ''; }
          var j = i, s = '';
          while (j < text.length && Object.prototype.hasOwnProperty.call(SUP, text.charAt(j))) { s += SUP[text.charAt(j)]; j++; }
          out.push(h('sup', { text: s })); i = j;
        } else { buf += ch; i++; }
      }
      if (buf) out.push(buf);
      return out;
    }

    var modeSeg = seg('mode', [
      { value: 'double', label: { vi: 'Máy nhân đôi', en: 'Doubling machine' } },
      { value: 'order', label: { vi: 'Thứ tự phép tính', en: 'Order of operations' } }
    ], function () { return st.mode; }, function (v) { st.mode = v; show(); });
    wrap.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Chọn máy', en: 'Choose a machine' }, 'span', 'wk-label'), modeSeg])]));

    /* ---------- doubling pane ---------- */
    var dPane = h('div.pw-pane');
    var baseSeg = seg('base', [
      { value: 2, label: { vi: 'Cơ số 2 (nhân đôi)', en: 'Base 2 (doubling)' } },
      { value: 3, label: { vi: 'Cơ số 3 (nhân ba)', en: 'Base 3 (tripling)' } }
    ], function () { return st.base; }, function (v) {
      if (v === st.base) return;
      st.base = v; st.n = Math.min(st.n, 1); st.last = 0; st.result = null;   // never lands on a picture still to be predicted
      drawDouble();
    });
    var svg = S.create(400, 280, { alt: { vi: 'Các ô vuông: ô xanh là ô cũ, ô cam là ô mới thêm vào', en: 'Unit squares: blue ones are old, orange ones were just added' } });
    var g = S.el('g');
    svg.appendChild(g);
    var predictBox = h('div.pw-predict', { 'data-role': 'predict-box' });
    var predictPrompt = h('div.wk-label', { 'data-role': 'predict-prompt' });
    var guessBtns = [0, 1, 2].map(function (i) {
      return h('button', { type: 'button', onclick: function () {
        var c = caseOf(st.base, st.n + 1);
        if (c && game.guess(c.key, c.choices[i])) drawDouble();
      } });
    });
    var guessSeg = h('div.wk-seg', { role: 'group', 'data-role': 'guess' }, guessBtns);
    predictBox.appendChild(predictPrompt);
    predictBox.appendChild(guessSeg);

    function go(n) { st.last = n > st.n ? 1 : n < st.n && n > 0 ? -1 : 0; st.n = n; }
    var minus = h('button.wk-btn', { type: 'button', 'data-role': 'minus', onclick: function () {
      if (st.n > 0) { go(st.n - 1); st.result = null; drawDouble(); }
    } }, bi({ vi: '− 1 số mũ', en: '− 1 exponent' }));
    var plus = h('button.wk-btn', { type: 'button', 'data-role': 'plus', onclick: function () {
      if (st.n >= MAXN[st.base]) return;
      go(st.n + 1);
      var c = caseOf(st.base, st.n), before = c ? game.get(c.key) : null;
      st.result = null;
      if (c && !(before && before.ok !== null)) {
        var ok = game.see(c.key);
        st.result = { ok: ok, pick: before ? before.pick : null };
        if (ok && c.task) ctx.done(c.task);
      }
      drawDouble();
    } }, bi({ vi: '+ 1 số mũ', en: '+ 1 exponent' }));
    var zero = h('button.wk-btn', { type: 'button', 'data-role': 'zero', onclick: function () {
      go(0); st.result = null; drawDouble();
    } }, bi({ vi: 'Về số mũ 0', en: 'Back to exponent 0' }));
    var again = h('button.wk-btn', { type: 'button', 'data-role': 'again', onclick: function () {
      game.reset(); go(0); st.result = null; drawDouble(); plus.focus();
    } }, bi({ vi: 'Đoán lại từ đầu', en: 'Predict all again' }));
    var formula = h('div.wk-value.pw-formula', { 'data-role': 'formula', 'aria-live': 'polite' });
    var dMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'double-msg' });
    dPane.appendChild(h('div.wk-group', null, [bi({ vi: 'Cơ số', en: 'Base' }, 'span', 'wk-label'), baseSeg]));
    dPane.appendChild(svg);
    dPane.appendChild(predictBox);
    dPane.appendChild(h('div.pw-row', null, [minus, plus, zero, again]));
    dPane.appendChild(h('div.wk-readout', null, [formula]));
    dPane.appendChild(dMsg);

    var OTHER = { vi: ' Con thử đoán ở một số mũ hay cơ số khác.', en: ' Try another exponent or base.' };
    var ALL_USED = { vi: ' Con đã xem hết các hình cần đoán. Muốn đoán nữa, con bấm “Đoán lại từ đầu”.', en: ' You have now seen every picture to predict. To go on, press “Predict all again”.' };
    function add(m, x) { return { vi: m.vi + x.vi, en: m.en + x.en }; }

    function drawPredict() {
      var c = caseOf(st.base, st.n + 1), s = c && game.get(c.key), used = Boolean(s && s.ok !== null), name = c ? c.base + sup(c.n) : '';
      predictBox.hidden = !c || Boolean(s && s.ok === true);
      again.hidden = game.open();
      if (predictBox.hidden) return;
      guessSeg.hidden = used;
      KL.ui.clear(predictPrompt).appendChild(bi(used && !game.open() ? {
        vi: 'Ô đoán cho ' + name + ' tạm khoá. Muốn đoán nữa, con bấm “Đoán lại từ đầu”.',
        en: 'The prediction for ' + name + ' is locked. To go on, press “Predict all again”.'
      } : used ? {
        vi: 'Ô đoán cho ' + name + ' tạm khoá. Con đoán đúng ngay lần đầu ở một hình khác thì ô này mở lại.',
        en: 'The prediction for ' + name + ' is locked. Get another picture right at the first try to open it again.'
      } : {
        vi: 'Trước khi bấm “+ 1 số mũ” lên ' + name + ', con đoán sẽ có mấy ô? Chỉ lần đoán đầu được tính.',
        en: 'Before pressing “+ 1 exponent” to ' + name + ', how many squares will there be? Only the first prediction counts.'
      }));
      guessBtns.forEach(function (b, i) {
        var val = c.choices[i];
        b.setAttribute('data-value', String(val));
        b.setAttribute('aria-pressed', String(Boolean(s && s.pick === val)));
        b.setAttribute('aria-disabled', String(Boolean(s)));
        KL.ui.clear(b).appendChild(bi({ vi: val + ' ô', en: val + ' squares' }));
      });
    }

    function drawDouble() {
      var a = st.base, n = st.n, v = pow(a, n), L = layout(a, n);
      g.innerHTML = '<rect width="400" height="280" rx="14" fill="#f8fafc"/>' + model.powerGridSvg(a, n, { x: 14, y: 12, w: 372, h: 256 }, { maxCell: 44, plain: st.last <= 0 }).svg;
      var f = a + sup(n) + ' = ' + (n >= 2 ? model.product(a, n) + ' = ' : '') + fmtNum(v);
      KL.ui.clear(formula).appendChild(h('span', { 'data-value': String(v) }, supHtml(f)));
      minus.disabled = n <= 0; plus.disabled = n >= MAXN[a];
      drawPredict();
      var next = caseOf(a, n + 1), waiting = next && game.get(next.key);
      waiting = waiting && waiting.ok === null ? waiting : null;
      var times = a === 2 ? { vi: 'gấp đôi', en: 'doubles' } : { vi: 'gấp ba', en: 'triples' }, m;
      if (waiting) {
        m = {
          vi: 'Con đã đoán ' + waiting.pick + ' ô cho ' + a + sup(n + 1) + '. Bấm “+ 1 số mũ” để kiểm chứng bằng hình.',
          en: 'You predicted ' + waiting.pick + ' squares for ' + a + sup(n + 1) + '. Press “+ 1 exponent” to check with the picture.'
        };
      } else if (n === 0) m = { vi: 'Số mũ 0: chưa nhân thừa số ' + a + ' nào, chỉ có 1 ô. Người ta quy ước ' + a + '⁰ = 1.', en: 'Exponent 0: no factor ' + a + ' yet, just 1 square. By agreement ' + a + '⁰ = 1.' };
      else if (n === 1) m = { vi: a + '¹ = ' + a + ': chỉ có một thừa số ' + a + '. Bấm “+ 1 số mũ” để nhân thêm một thừa số nữa.', en: a + '¹ = ' + a + ': only one factor ' + a + '. Press “+ 1 exponent” to multiply by one more.' };
      else if (st.last > 0) m = { vi: 'Thêm 1 vào số mũ là nhân thêm một thừa số ' + a + ', nên số ô ' + times.vi + ': ' + fmtNum(L.prev.count) + ' thành ' + fmtNum(v) + '. Ô cam là ô mới.', en: 'One more in the exponent means one more factor ' + a + ', so the number of squares ' + times.en + ': ' + fmtNum(L.prev.count) + ' becomes ' + fmtNum(v) + '. The orange squares are new.' };
      else m = { vi: a + sup(n) + ' là tích của ' + n + ' thừa số ' + a + ', bằng ' + fmtNum(v) + ' ô.', en: a + sup(n) + ' is the product of ' + n + ' factors of ' + a + ': ' + fmtNum(v) + ' squares.' };

      if (st.result) {
        if (st.result.ok) {
          m = { vi: 'Đoán đúng! ' + m.vi, en: 'Right prediction! ' + m.en };
          if (a === 2 && n === 3) m = add(m, { vi: ' Để ý: 2³ = 8, không phải 2 · 3 = 6.', en: ' Notice: 2³ = 8, not 2 · 3 = 6.' });
        } else {
          m = st.result.pick === null ? add(m, { vi: ' Con xem hình trước khi đoán nên lần này chưa tính.', en: ' You saw the picture before predicting, so this one does not count.' }) : {
            vi: 'Con đoán ' + st.result.pick + ' ô, hình có ' + fmtNum(v) + ' ô: số ô cũ nhân với cơ số.',
            en: 'You predicted ' + st.result.pick + ', the picture shows ' + fmtNum(v) + ': the old number times the base.'
          };
          if (game.open()) m = add(m, OTHER);
        }
        if (!game.open()) m = add(m, ALL_USED);
      }
      if (n === MAXN[a]) m = { vi: m.vi + ' Máy chỉ vẽ đến đây. Cứ tiếp tục thì ' + a + '¹⁰ = ' + fmtNum(pow(a, 10)) + '!', en: m.en + ' The machine stops here. Keep going and ' + a + '¹⁰ = ' + fmtNum(pow(a, 10)) + '!' };
      KL.ui.clear(dMsg).appendChild(bi(m));
    }

    /* ---------- order pane ---------- */
    var oPane = h('div.pw-pane');
    var exprSeg = seg('expr-choice', EXPRS.map(function (e, i) { return { value: i, label: e }; }), function () { return st.expr; },
      function (v) { st.expr = v; resetExpr(); });
    var exprBox = h('div.pw-expr', { 'data-role': 'expr', 'aria-live': 'polite' });
    var hintBtn = h('button.wk-btn', { type: 'button', 'data-role': 'hint', onclick: function () { st.hint = nextStep(st.tokens); st.hinted = true; st.bad = -1; st.note = 'hint'; drawOrder(); } }, bi({ vi: 'Gợi ý', en: 'Hint' }));
    var resetBtn = h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: resetExpr }, bi({ vi: 'Làm lại', en: 'Start again' }));
    var hist = h('ol.pw-hist', { 'data-role': 'history' });
    var oMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'order-msg' });
    oPane.appendChild(h('div.wk-group', null, [bi({ vi: 'Chọn biểu thức', en: 'Choose an expression' }, 'span', 'wk-label'), exprSeg]));
    oPane.appendChild(bi({ vi: 'Bấm vào phép tính phải làm trước.', en: 'Press the operation that comes first.' }, 'div', 'wk-label'));
    oPane.appendChild(exprBox);
    oPane.appendChild(h('div.pw-row', null, [hintBtn, resetBtn]));
    oPane.appendChild(hist);
    oPane.appendChild(oMsg);

    var KIND = {
      brackets: { vi: 'trong ngoặc trước', en: 'brackets first' },
      power: { vi: 'luỹ thừa', en: 'power' },
      muldiv: { vi: 'nhân, chia', en: 'multiply, divide' },
      addsub: { vi: 'cộng, trừ', en: 'add, subtract' }
    };
    var WHY = {
      bracket: { vi: 'Chưa được! Còn ngoặc chưa tính xong. Tính trong ngoặc trước: ngoặc tròn ( ), rồi ngoặc vuông [ ], rồi ngoặc nhọn { }.', en: 'Not yet! A bracket is still open. Work inside the brackets first: ( ), then [ ], then { }.' },
      power: { vi: 'Chưa được! Ở đây còn luỹ thừa. Luỹ thừa làm trước nhân, chia, cộng, trừ.', en: 'Not yet! There is still a power here. Powers come before multiplying, dividing, adding and subtracting.' },
      muldiv: { vi: 'Chưa được! Còn phép nhân hoặc chia. Nhân, chia làm trước cộng, trừ.', en: 'Not yet! There is still a multiplication or division. Those come before adding and subtracting.' },
      leftright: { vi: 'Chưa được! Phép bên trái cùng mức với phép này. Cùng mức thì làm từ trái sang phải.', en: 'Not yet! The operation on its left is at the same level. Same level: go from left to right.' }
    };
    function opButton(i, children) {
      var cls = 'button.pw-op' + (i === st.hint ? '.pw-hint' : '') + (i === st.bad ? '.pw-bad' : '');
      return h(cls, { type: 'button', 'data-role': 'op', 'data-index': String(i), onclick: function () { press(i); } }, children);
    }
    function drawExpr() {
      var tk = st.tokens, i;
      KL.ui.clear(exprBox);
      if (tk.length === 1) { exprBox.appendChild(h('span.pw-num.pw-done', { 'data-role': 'value', text: fmtNum(tk[0]) })); return; }
      for (i = 0; i < tk.length; i++) {
        var t = tk[i];
        if (isNum(t) && tk[i + 1] === '^') { exprBox.appendChild(opButton(i + 1, [fmtNum(t), h('sup', { text: String(tk[i + 2]) })])); i += 2; }
        else if (CLOSE[t] && tk[i + 1] === '^') { exprBox.appendChild(h('span.pw-br', { text: t })); exprBox.appendChild(opButton(i + 1, h('sup', { text: String(tk[i + 2]) }))); i += 2; }
        else if (isNum(t)) exprBox.appendChild(h('span.pw-num', { text: fmtNum(t) }));
        else if (LEVEL[t]) exprBox.appendChild(opButton(i, t));
        else exprBox.appendChild(h('span.pw-br', { text: t }));
      }
    }
    /* The operation buttons are redrawn after each press: keep the keyboard on the expression (or on “Làm lại” at the end). */
    function focusExpr() {
      var b = exprBox.querySelector('button.pw-bad') || exprBox.querySelector('button') || resetBtn;
      b.focus({ preventScroll: true });
    }
    function press(i) {
      var r = check(st.tokens, i);
      st.hint = -1;
      if (!r.ok) { st.bad = i; st.wrong++; st.note = r.reason; if (st.expr === 0) ctx.done('order-wrong'); drawOrder(); focusExpr(); return; }
      st.bad = -1; st.tokens = r.tokens; st.hist.push({ text: format(r.tokens), kind: r.kind, op: r.op }); st.note = 'ok';
      drawOrder();
      focusExpr();
      if (st.tokens.length === 1 && !st.wrong && !st.hinted) {
        if (st.expr === 0) ctx.done('order-13');
        if (st.expr === 1) ctx.done('order-18');
      }
    }
    function resetExpr() { st.tokens = tokenize(EXPRS[st.expr]); st.hist = []; st.wrong = 0; st.hinted = false; st.hint = -1; st.bad = -1; st.note = null; drawOrder(); }
    function drawOrder() {
      drawExpr();
      KL.ui.clear(hist);
      hist.appendChild(h('li', { 'data-kind': 'start' }, [h('b', null, supHtml(EXPRS[st.expr])), bi({ vi: 'biểu thức', en: 'the expression' }, 'span', 'pw-why')]));
      st.hist.forEach(function (s) {
        var lab = KIND[s.kind];
        if (s.kind === 'brackets') { var sub = KIND[levelKind(s.op)]; lab = { vi: 'trong ngoặc: ' + sub.vi, en: 'inside brackets: ' + sub.en }; }
        hist.appendChild(h('li', { 'data-kind': s.kind }, [h('b', null, supHtml('= ' + s.text)), bi(lab, 'span', 'pw-why')]));
      });
      var done = st.tokens.length === 1, m, bad = false;
      if (done) m = { vi: 'Xong! Giá trị của biểu thức là ' + fmtNum(st.tokens[0]) + (st.wrong ? '. Máy đã chặn ' + st.wrong + ' lần bấm sai thứ tự.' : ', không bấm sai lần nào.'),
        en: 'Done! The value of the expression is ' + fmtNum(st.tokens[0]) + (st.wrong ? '. The machine stopped ' + st.wrong + (st.wrong === 1 ? ' press' : ' presses') + ' in the wrong order.' : ', with no wrong presses.') };
      if (done && (st.wrong || st.hinted)) m = add(m, st.hinted ? { vi: ' Con đã dùng Gợi ý. Bấm “Làm lại” để tự tính trọn một lần nhé.', en: ' You used a hint. Press “Start again” and work it all out yourself.' } :
        { vi: ' Bấm “Làm lại” để tính trọn một lần không bấm sai nhé.', en: ' Press “Start again” and try it with no wrong press.' });
      if (done) { /* said above */ } else if (st.note === 'hint') m = { vi: 'Phép tô xanh là phép làm trước.', en: 'The green operation comes first.' };
      else if (WHY[st.note]) { m = WHY[st.note]; bad = true; }
      else if (st.note === 'ok') m = { vi: 'Đúng thứ tự. Bấm phép tiếp theo.', en: 'Right order. Press the next operation.' };
      else m = { vi: 'Phép nào phải làm trước? Bấm vào nó.', en: 'Which operation comes first? Press it.' };
      KL.ui.clear(oMsg).appendChild(bi(m, 'span', bad ? 'pw-msg-bad' : null));
      hintBtn.disabled = done;
    }

    function show() {
      dPane.hidden = st.mode !== 'double'; oPane.hidden = st.mode !== 'order';
      if (st.mode === 'double') drawDouble(); else drawOrder();
    }
    wrap.appendChild(dPane);
    wrap.appendChild(oPane);
    show();
    return { destroy: function () {} };
  }
  powerMachine.model = model;

  KL.registerWidget('m6-powers/power-machine', powerMachine);
})(typeof window !== 'undefined' ? window : globalThis);
