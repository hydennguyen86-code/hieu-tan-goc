/* [Claude] m3-expressions widgets: "order-lab" = pick a number expression, then tap the operation to do FIRST.
 * Right tap: the widget rewrites the expression one step (= ...), boxes the part just worked out and says which rule it used.
 * Wrong tap: it works the expression out in that wrong order and shows the different value (or why it cannot be done),
 * then lets the child tap again. Missions tick by themselves: mixed, left-right, brackets, compare.
 * Pure model (no DOM): KL.widgets['m3-expressions/order-lab'].model, also used by lesson.js and tests.
 * Rules taught (grade 3): only + − or only × : -> left to right; + − mixed with × : -> × : first; brackets -> inside first. */
(function (root) {
  'use strict';
  var KL = root.KL;

  var LEVEL = { '+': 1, '−': 1, '×': 2, ':': 2 };
  var MAX = 100000;

  /** 12000 -> '12 000' (SGK: groups of three digits split by a space). */
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  /** '(2 000 + 3 000) × 2' -> ['(', 2000, '+', 3000, ')', '×', 2]. Digit groups split by ONE space make one number. */
  function tokenize(text) {
    var out = [], re = /\d{1,3}(?: \d{3})+|\d+|[+\-−×x*:÷/()]/g, m, rest = String(text).replace(re, '').trim();
    if (rest) throw new Error('m3-expressions: cannot read "' + rest + '" in ' + text);
    while ((m = re.exec(String(text)))) {
      var s = m[0];
      if (/\d/.test(s)) out.push(Number(s.replace(/ /g, '')));
      else out.push(s === '-' ? '−' : (s === 'x' || s === '*') ? '×' : (s === '÷' || s === '/') ? ':' : s);
    }
    return out;
  }
  /** tokens -> text; lang 'en' writes ÷ for the SGK sign ':'. */
  function format(tk, lang) {
    return tk.map(function (t) { return typeof t === 'number' ? fmt(t) : (t === ':' && lang === 'en' ? '÷' : t); })
      .join(' ').replace(/\( /g, '(').replace(/ \)/g, ')');
  }
  function isOp(t) { return typeof t === 'string' && LEVEL[t] > 0; }
  function opIndexes(tk) { var r = []; tk.forEach(function (t, i) { if (isOp(t)) r.push(i); }); return r; }
  function hasBrackets(tk) { return tk.indexOf('(') >= 0; }
  /** Index of the operation the rules do next: innermost brackets first; there (or in the whole line) the first × or : from
   *  the left, otherwise the first + or − from the left. -1 when the line is a single number. */
  function nextAt(tk) {
    var close = tk.indexOf(')'), lo = 0, hi = tk.length, i;
    if (close >= 0) { lo = tk.lastIndexOf('(', close) + 1; hi = close; }
    for (i = lo; i < hi; i++) if (LEVEL[tk[i]] === 2) return i;
    for (i = lo; i < hi; i++) if (LEVEL[tk[i]] === 1) return i;
    return -1;
  }
  function calc(a, op, b) {
    if (op === '+') return a + b;
    if (op === '−') return a - b;
    if (op === '×') return a * b;
    return a / b;
  }
  /** Do the operation at index `at`. ok = false when it cannot be done in whole numbers (a − b with b > a, or a : b not exact). */
  function reduceAt(tk, at) {
    var a = tk[at - 1], op = tk[at], b = tk[at + 1];
    if (!isOp(op) || typeof a !== 'number' || typeof b !== 'number') throw new Error('m3-expressions: no operation at ' + at + ' in ' + format(tk));
    var v = calc(a, op, b), ok = v >= 0 && Math.floor(v) === v;
    var next = tk.slice(0, at - 1).concat([v], tk.slice(at + 2));
    var open = at - 2;   // brackets around a single number are dropped at once: (5 000) -> 5 000
    if (tk[open] === '(' && tk[at + 2] === ')') next = next.slice(0, open).concat([v], next.slice(open + 3));
    return { tokens: next, a: a, op: op, b: b, value: v, ok: ok };
  }
  /** Which rule chose the step at `at`: 'brackets', 'muldiv-first', 'last' (one operation left) or 'left-right'. */
  function ruleOf(tk, at) {
    var close = tk.indexOf(')');
    if (close >= 0 && at > tk.lastIndexOf('(', close) && at < close) return 'brackets';
    var ops = opIndexes(tk);
    if (ops.length === 1) return 'last';
    var levels = ops.map(function (i) { return LEVEL[tk[i]]; });
    if (LEVEL[tk[at]] === 2 && levels.indexOf(1) >= 0) return 'muldiv-first';
    return 'left-right';
  }
  /** Why tapping `at` is not the next step: 'brackets', 'muldiv-first' or 'left-right'. null if it IS the next step. */
  function whyWrong(tk, at) {
    var right = nextAt(tk);
    if (at === right) return null;
    if (hasBrackets(tk) && ruleOf(tk, right) === 'brackets') return 'brackets';
    if (LEVEL[tk[right]] === 2 && LEVEL[tk[at]] === 1) return 'muldiv-first';
    return 'left-right';
  }
  /** All the lines when worked out by the rules: [{ tokens (before), at, a, op, b, value, rule }] and the value. */
  function steps(text) {
    var tk = Array.isArray(text) ? text.slice() : tokenize(text), out = [], guard = 0;
    while (opIndexes(tk).length && guard++ < 20) {
      var at = nextAt(tk), r = reduceAt(tk, at);
      out.push({ tokens: tk, at: at, a: r.a, op: r.op, b: r.b, value: r.value, ok: r.ok, rule: ruleOf(tk, at) });
      tk = r.tokens;
    }
    return { steps: out, value: tk.length === 1 ? tk[0] : NaN, ok: out.every(function (s) { return s.ok; }) };
  }
  function evaluate(text) { return steps(text).value; }
  /** The child does `at` first (ignoring brackets, as children who skip them do), then the rules finish the line.
   *  -> { first: {a, op, b, value, ok}, lines: [tokens after each step], value, ok }; ok = false: a step was not a whole number. */
  function wrongPath(tk, at) {
    var k = opIndexes(tk).indexOf(at);
    if (k < 0) throw new Error('m3-expressions: no operation at ' + at);
    var flat = tk.filter(function (t) { return t !== '(' && t !== ')'; });
    var first = reduceAt(flat, opIndexes(flat)[k]), lines = [first.tokens];
    if (!first.ok) return { first: first, lines: lines, value: NaN, ok: false };
    var rest = steps(first.tokens);
    rest.steps.forEach(function (s, i) { lines.push(i + 1 < rest.steps.length ? rest.steps[i + 1].tokens : [rest.value]); });
    return { first: first, lines: lines, value: rest.value, ok: rest.ok };
  }
  /** 'brackets' if the expression has brackets, 'mixed' if it mixes + − with × :, else 'same' (left to right). */
  function kind(text) {
    var tk = Array.isArray(text) ? text : tokenize(text);
    if (hasBrackets(tk)) return 'brackets';
    var lv = opIndexes(tk).map(function (i) { return LEVEL[tk[i]]; });
    return lv.indexOf(1) >= 0 && lv.indexOf(2) >= 0 ? 'mixed' : 'same';
  }

  /* The expressions offered by the widget (mental numbers: round thousands, small factors). */
  var EXAMPLES = [
    '2 000 + 3 000 × 2',
    '20 000 − 12 000 : 4',
    '10 000 − 4 000 + 2 000',
    '12 000 : 2 × 3',
    '(2 000 + 3 000) × 2',
    '(5 000 + 3 000) × 2 − 4 000'
  ];

  var model = { LEVEL: LEVEL, MAX: MAX, EXAMPLES: EXAMPLES, fmt: fmt, tokenize: tokenize, format: format, nextAt: nextAt, reduceAt: reduceAt,
    ruleOf: ruleOf, whyWrong: whyWrong, steps: steps, evaluate: evaluate, wrongPath: wrongPath, kind: kind, opIndexes: opIndexes };

  /* ---------- words (HTML, never inside the SVG) ---------- */
  function both(tk) { return { vi: format(tk, 'vi'), en: format(tk, 'en') }; }
  function pairText(r) { return { vi: fmt(r.a) + ' ' + r.op + ' ' + fmt(r.b), en: fmt(r.a) + ' ' + (r.op === ':' ? '÷' : r.op) + ' ' + fmt(r.b) }; }
  var OP_NAME = { '+': ['cộng', 'add'], '−': ['trừ', 'subtract'], '×': ['nhân', 'multiply'], ':': ['chia', 'divide'] };
  var RULE_MSG = {
    'brackets': ['Đúng! Có ngoặc thì tính trong ngoặc trước: ', 'Right! Brackets first: '],
    'muldiv-first': ['Đúng! Có cả cộng, trừ và nhân, chia thì nhân, chia trước: ', 'Right! With + − and × ÷ together, do × ÷ first: '],
    'last': ['Đúng! Chỉ còn một phép tính: ', 'Right! Only one step is left: '],
    'left-right': ['Đúng! Các phép tính cùng loại thì làm từ trái sang phải: ', 'Right! Steps of the same kind go from left to right: ']
  };
  var WRONG_MSG = {
    'brackets': ['Chưa đúng thứ tự. Có ngoặc thì tính trong ngoặc trước.', 'Wrong order. With brackets, work inside the brackets first.'],
    'muldiv-first': ['Chưa đúng thứ tự. Có cả cộng, trừ và nhân, chia thì nhân, chia trước.', 'Wrong order. With + − and × ÷ together, do × ÷ first.'],
    'left-right': ['Chưa đúng thứ tự. Các phép tính cùng loại thì làm từ trái sang phải.', 'Wrong order. Steps of the same kind go from left to right.']
  };
  var RULE_CHIP = { 'brackets': 'brackets', 'muldiv-first': 'muldiv', 'last': null, 'left-right': 'left' };

  function orderLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m3-expressions',
      '.ex-lab .ex-board{background:#fff;border:3px solid #ddd6fe;border-radius:16px;padding:.6rem .7rem;margin-top:.6rem}' +
      '.ex-line{display:flex;flex-wrap:wrap;align-items:center;gap:.3rem .35rem;font-size:clamp(1.25rem,5.6vw,1.8rem);font-weight:800;color:#1e293b;padding:.25rem 0;line-height:1.25}' +
      '.ex-line+.ex-line{border-top:2px dashed #e2e8f0}' +
      '.ex-eq{color:#64748b;min-width:1ch}' +
      '.ex-num,.ex-sign{white-space:nowrap}' +
      '.ex-sign{color:#64748b}' +
      '.ex-pair{display:inline-flex;gap:.3rem;align-items:center;border:3px solid #ea580c;background:#fff7ed;border-radius:10px;padding:0 .3rem;white-space:nowrap}' +
      '.ex-res{border:3px solid #ea580c;background:#fff7ed;border-radius:10px;padding:0 .3rem;white-space:nowrap}' +
      '.ex-final{border:3px solid #15803d;background:#dcfce7;border-radius:10px;padding:0 .4rem;color:#15803d}' +
      '.ex-lab button.ex-op{min-width:2.6rem;min-height:2.6rem;font-size:inherit;font-weight:800;border:3px solid #7c3aed;background:#f5f3ff;color:#4c1d95;border-radius:12px;cursor:pointer;padding:0 .35rem;line-height:1}' +
      '.ex-lab button.ex-op:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}' +
      '.ex-lab button.ex-op[data-tried="wrong"]{border-color:#dc2626;background:#fee2e2;color:#991b1b}' +
      '.ex-rules{display:flex;flex-wrap:wrap;gap:.35rem;margin-top:.6rem}' +
      '.ex-chip{border:2px solid #cbd5e1;border-radius:999px;padding:.15rem .6rem;font-weight:800;font-size:.9rem;background:#f8fafc;color:#475569}' +
      '.ex-chip[data-on="true"]{border-color:#ea580c;background:#fff7ed;color:#9a3412}' +
      '.ex-wrong{margin-top:.5rem;padding:.5rem .8rem;border-radius:12px;background:#fee2e2;border:2px solid #dc2626;font-weight:700;font-size:.95rem}' +
      '.ex-wrong[hidden]{display:none}' +
      '.ex-wrong .ex-line{font-size:clamp(1.05rem,4.6vw,1.35rem);color:#991b1b}' +
      '.ex-row{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:.6rem}' +
      '.ex-lab .wk-seg button{font-size:1rem}');

    var st = { ex: 0, tk: null, history: [], wrongSeen: null, finished: false, rule: null };
    var root0 = h('div.ex-lab');
    host.appendChild(root0);

    /* expression picker */
    var exBox = h('div.wk-seg', { role: 'group', 'data-role': 'expr' });
    function drawPicker() {
      clear(exBox);
      EXAMPLES.forEach(function (text, i) {
        exBox.appendChild(h('button', { type: 'button', 'aria-pressed': st.ex === i ? 'true' : 'false', 'data-value': String(i),
          onclick: function () { start(i); } }, bi(both(tokenize(text)))));
      });
    }
    root0.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Chọn biểu thức', en: 'Pick an expression' }, 'span', 'wk-label'), exBox])]));

    var board = h('div.ex-board', { 'data-role': 'board' });
    var rules = h('div.ex-rules', { 'data-role': 'rules' });
    var CHIPS = [
      ['brackets', { vi: '( ) trong ngoặc trước', en: '( ) brackets first' }],
      ['muldiv', { vi: '× : trước, + − sau', en: '× ÷ first, + − after' }],
      ['left', { vi: 'cùng loại: trái → phải', en: 'same kind: left → right' }]
    ];
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var wrong = h('div.ex-wrong', { 'data-role': 'wrong', hidden: true });
    var reset = h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () { start(st.ex); } }, bi({ vi: 'Làm lại', en: 'Start again' }));
    root0.appendChild(board);
    root0.appendChild(rules);
    root0.appendChild(msg);
    root0.appendChild(wrong);
    root0.appendChild(h('div.ex-row', null, [reset]));

    function drawRules() {
      clear(rules);
      CHIPS.forEach(function (c) { rules.appendChild(bi(c[1], 'span', 'ex-chip')); rules.lastChild.setAttribute('data-chip', c[0]); rules.lastChild.setAttribute('data-on', st.rule === c[0] ? 'true' : 'false'); });
    }
    function tokenNodes(tk, opts) {
      opts = opts || {};
      var nodes = [], i;
      for (i = 0; i < tk.length; i++) {
        var t = tk[i];
        if (opts.box != null && i === opts.box - 1) {   // the pair just worked out, boxed
          nodes.push(h('span.ex-pair', { 'data-role': 'pair' }, [h('span.ex-num', { text: fmt(tk[i]) }), signNode(tk[i + 1]), h('span.ex-num', { text: fmt(tk[i + 2]) })]));
          i += 2; continue;
        }
        if (typeof t === 'number') nodes.push(h('span.ex-num' + (opts.res === i ? '.ex-res' : '') + (opts.final ? '.ex-final' : ''), { text: fmt(t), 'data-role': opts.res === i ? 'res' : (opts.final ? 'value' : null) }));
        else if (isOp(t) && opts.buttons) nodes.push(opButton(tk, i));
        else nodes.push(signNode(t));
      }
      return nodes;
    }
    function signNode(t) { return t === ':' ? bi({ vi: ':', en: '÷' }, 'span', 'ex-sign') : h('span.ex-sign', { text: t }); }
    function opButton(tk, i) {
      var name = OP_NAME[tk[i]];
      var b = h('button.ex-op', { type: 'button', 'data-role': 'op', 'data-at': String(i), 'data-op': tk[i],
        'aria-label': KL.i18n.plain({ vi: 'Làm phép ' + name[0] + ' này trước', en: name[1] + ' here first' }),
        onclick: function () { tap(i); } }, tk[i] === ':' ? bi({ vi: ':', en: '÷' }) : tk[i]);
      if (st.wrongSeen && st.wrongSeen.at === i && st.wrongSeen.tk === st.tk) b.setAttribute('data-tried', 'wrong');
      return b;
    }
    function line(prefix, nodes, role) { return h('div.ex-line', { 'data-role': role || 'line' }, [h('span.ex-eq', { text: prefix })].concat(nodes)); }

    function draw() {
      clear(board);
      board.setAttribute('data-expr', format(st.tk));   // the line still to work out (read by tests)
      st.history.forEach(function (hst, k) {
        board.appendChild(line(k ? '=' : '', tokenNodes(hst.tokens, { box: hst.at, res: k ? hst.resAt : null }), 'done-line'));
      });
      var now = st.history.length;
      if (st.finished) board.appendChild(line('=', tokenNodes(st.tk, { final: true }), 'final-line'));
      else board.appendChild(line(now ? '=' : '', tokenNodes(st.tk, { buttons: true, res: now ? st.resAt : null }), 'now-line'));
      drawRules();
    }

    function start(i) {
      st.ex = i; st.tk = tokenize(EXAMPLES[i]); st.history = []; st.wrongSeen = null; st.wrongValues = []; st.finished = false; st.rule = null; st.resAt = null;
      wrong.hidden = true; clear(wrong);
      drawPicker(); draw();
      clear(msg).appendChild(bi({ vi: 'Con làm phép tính nào trước? Bấm vào dấu của phép tính đó.', en: 'Which step do you do first? Tap its sign.' }));
    }

    function tap(at) {
      if (st.finished) return;
      var why = whyWrong(st.tk, at);
      if (why) { showWrong(at, why); return; }
      var rule = ruleOf(st.tk, at), r = reduceAt(st.tk, at);
      st.history.push({ tokens: st.tk, at: at, resAt: st.resAt });
      st.rule = RULE_CHIP[rule];
      st.tk = r.tokens;
      st.resAt = st.history[st.history.length - 1].tokens[at - 2] === '(' && st.history[st.history.length - 1].tokens[at + 2] === ')' ? at - 2 : at - 1;
      st.wrongSeen = null;
      wrong.hidden = true;
      var p = pairText(r), say = RULE_MSG[rule];
      var text = { vi: say[0] + p.vi + ' = ' + fmt(r.value) + '.', en: say[1] + p.en + ' = ' + fmt(r.value) + '.' };
      if (st.tk.length === 1) {
        st.finished = true;
        var v = fmt(st.tk[0]);
        text.vi += ' Giá trị của biểu thức là ' + v + '.';
        text.en += ' The value of the expression is ' + v + '.';
        var other = st.wrongValues.filter(function (w) { return w !== st.tk[0]; });
        if (other.length) {
          text.vi += ' Sai thứ tự lại ra ' + fmt(other[0]) + '. Thứ tự làm đổi cả kết quả!';
          text.en += ' The wrong order gave ' + fmt(other[0]) + '. The order changes the answer!';
          ctx.done('compare');
        }
        var k = kind(EXAMPLES[st.ex]);
        ctx.done(k === 'same' ? 'left-right' : k);
      }
      draw();
      clear(msg).appendChild(bi(text));
    }

    function showWrong(at, why) {
      var w = wrongPath(st.tk, at), f = w.first, p = pairText(f);
      st.wrongSeen = { at: at, tk: st.tk };
      clear(wrong);
      var head = { vi: 'Nếu làm ' + p.vi + ' trước:', en: 'If you do ' + p.en + ' first:' };
      wrong.appendChild(bi(head, 'div'));
      if (!w.ok && !f.ok) {
        wrong.appendChild(bi(f.op === '−' ? { vi: fmt(f.a) + ' bé hơn ' + fmt(f.b) + ', không trừ được!', en: fmt(f.a) + ' is less than ' + fmt(f.b) + ', so you cannot subtract!' }
          : { vi: fmt(f.a) + ' không chia hết cho ' + fmt(f.b) + '!', en: fmt(f.a) + ' cannot be shared exactly by ' + fmt(f.b) + '!' }, 'div'));
      } else {
        w.lines.forEach(function (tk) { wrong.appendChild(line('=', tokenNodes(tk, tk.length === 1 ? { final: false } : {}), 'wrong-line')); });
        if (w.ok) st.wrongValues.push(w.value);
        wrong.appendChild(bi({ vi: 'Ra ' + fmt(w.value) + '. Con thử lại với dấu khác nhé.', en: 'That gives ' + fmt(w.value) + '. Try another sign.' }, 'div'));
      }
      wrong.hidden = false;
      wrong.setAttribute('data-value', w.ok ? String(w.value) : 'none');
      draw();
      clear(msg).appendChild(bi({ vi: WRONG_MSG[why][0], en: WRONG_MSG[why][1] }));
    }

    start(0);
    return { destroy: function () {} };
  }
  orderLab.model = model;

  KL.registerWidget('m3-expressions/order-lab', orderLab);
})(typeof window !== 'undefined' ? window : globalThis);
