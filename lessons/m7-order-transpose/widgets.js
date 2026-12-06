/* [Qoder-dot10] m7-order-transpose widgets.
 *
 * 1. "m7-order-transpose/balance" (explore): the transpose rule. An equation is shown as two pans of
 *    term chips. Tapping a chip moves it to the other side and FLIPS its sign, and the readout keeps
 *    recomputing both sides so the child sees the equality survive the move: a = b + c  =>  a - c = b.
 * 2. "m7-order-transpose/ops" (step 3): the order-of-operations stepper. Each press runs exactly ONE
 *    operation - always the highest-priority one (deepest bracket, then power, then ×/, then +,-),
 *    left to right inside a level - and names the rule it used.
 *
 * Both factories expose a pure `model` (no DOM) so tests can recompute every number.
 * Instructions and long text go through HTML (wk-msg / wk-value / wk-label); SVG text stays >= 30 and bilingual.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var MINUS = '\u2212', SUP = ['\u2070', '\u00b9', '\u00b2', '\u00b3', '\u2074', '\u2075', '\u2076', '\u2077', '\u2078', '\u2079'];
  function sup(k) { return String(k).split('').map(function (c) { return SUP[+c]; }).join(''); }

  /* ============================ rationals (shared) ============================ */
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function frac(n, d) {
    d = d == null ? 1 : d; if (!d) return null;
    if (d < 0) { n = -n; d = -d; }
    var g = gcd(Math.round(Math.abs(n) * 1e6), Math.round(Math.abs(d) * 1e6)) / 1e6;
    return { n: n / g, d: d / g };
  }
  function add(a, b) { return frac(a.n * b.d + b.n * a.d, a.d * b.d); }
  function sub(a, b) { return add(a, { n: -b.n, d: b.d }); }
  function mul(a, b) { return frac(a.n * b.n, a.d * b.d); }
  function div(a, b) { return frac(a.n * b.d, a.d * b.n); }
  function neg(a) { return { n: -a.n, d: a.d }; }
  function isInt(f) { return f.d === 1 || (f.n % f.d === 0); }
  /** A fraction prints as a decimal when it terminates (denominator has only factors 2 and 5). */
  function terminates(d) { d = Math.abs(Math.round(d)); while (d % 2 === 0) d /= 2; while (d % 5 === 0) d /= 5; return d === 1; }
  function dec(v) { var s = String(Math.round(v * 1000) / 1000); return s.indexOf('.') < 0 ? s : s.replace(/0+$/, '').replace(/\.$/, ''); }
  function fmt(f, lang) {
    if (!f) return '0';
    var m = lang === 'en' ? '-' : MINUS;
    var n = f.n, d = f.d;
    if (isInt(f)) { n = n / d; d = 1; }
    var txt;
    if (d === 1) txt = String(Math.abs(n));
    else if (terminates(d)) { txt = dec(Math.abs(n) / d); if (lang !== 'en') txt = txt.replace('.', ','); }
    else txt = Math.abs(n) + '/' + d;
    return (f.n < 0 ? m : '') + txt;
  }

  /* ============================ model: chuyển vế (transpose) ============================ */
  var eqModel = {
    T: function (k, n, d, s) { return { k: k, v: frac(n, d == null ? 1 : d), s: s == null ? 1 : s }; },
    // Every equation below is one of the SGK-style find-x problems; `answer` is the unknown's letter.
    EQS: [
      { name: 'x', left: [{ k: 'n', v: frac(51, 10), s: 1 }, { k: 'x', v: frac(1), s: 1 }], right: [{ k: 'n', v: frac(7), s: 1 }], want: '1,9' },
      { name: 'a', left: [{ k: 'x', v: frac(1), s: 1 }, { k: 'n', v: frac(6), s: 1 }], right: [{ k: 'n', v: frac(9), s: -1 }], want: '\u221215' },
      { name: 'b', left: [{ k: 'x', v: frac(1), s: 1 }, { k: 'n', v: frac(8), s: -1 }], right: [{ k: 'n', v: frac(3), s: -1 }], want: '5' },
      { name: 'x', left: [{ k: 'x', v: frac(1), s: 1 }, { k: 'n', v: frac(725, 100), s: 1 }], right: [{ k: 'n', v: frac(1575, 100), s: 1 }], want: '8,5' },
      { name: 'x', left: [{ k: 'n', v: frac(12), s: 1 }, { k: 'x', v: frac(1), s: -1 }], right: [{ k: 'n', v: frac(5), s: 1 }], want: '7' }
    ],
    gcd: gcd, frac: frac, add: add, sub: sub, mul: mul, div: div, neg: neg, fmt: fmt,
    /** One term as text: sign is separate from the value, so moving a term only flips `s`. */
    termText: function (t, first, name) {
      var v = name || 'x', abs = { n: Math.abs(t.v.n), d: t.v.d };
      var body = t.k === 'x' ? (abs.n === 1 && abs.d === 1 ? v : fmt(abs) + v) : fmt(abs);
      if (first) return (t.s < 0 ? MINUS : '') + body;
      return (t.s < 0 ? MINUS : '+') + ' ' + body;
    },
    sideText: function (eq, side) {
      var out = '';
      eq[side].forEach(function (t, i) { out += eqModel.termText(t, i === 0, eq.name) + (i < eq[side].length - 1 ? ' ' : ''); });
      return out || '0';
    },
    eqText: function (eq) { return eqModel.sideText(eq, 'left') + ' = ' + eqModel.sideText(eq, 'right'); },
    sumSide: function (eq, side, x) {
      var acc = frac(0);
      eq[side].forEach(function (t) {
        var v = t.k === 'x' ? mul(t.v, x) : { n: t.v.n, d: t.v.d };
        acc = add(acc, { n: (t.s < 0 ? -1 : 1) * v.n, d: v.d });
      });
      return acc;
    },
    trueFor: function (eq, x) {
      if (!x) return false;
      var l = eqModel.sumSide(eq, 'left', x), r = eqModel.sumSide(eq, 'right', x);
      return l.n === r.n && l.d === r.d;
    },
    /** Move term i of `side` across the equals sign: the sign flips, nothing else changes. */
    moveTerm: function (eq, side, i) {
      var other = side === 'left' ? 'right' : 'left';
      var out = { name: eq.name, want: eq.want, left: eq.left.map(cloneT), right: eq.right.map(cloneT) };
      var t = out[side][i];
      out[side].splice(i, 1);
      out[other].push({ k: t.k, v: { n: t.v.n, d: t.v.d }, s: -t.s });
      return out;
    },
    /** Put the unknown alone on the left: subtract the number part from both sides, then divide. */
    solve: function (eq) {
      var coef = frac(0), nums = frac(0);
      eq.left.forEach(function (t) { if (t.k === 'x') coef = add(coef, { n: t.s * t.v.n, d: t.v.d }); else nums = add(nums, { n: t.s * t.v.n, d: t.v.d }); });
      eq.right.forEach(function (t) { if (t.k === 'x') coef = sub(coef, { n: t.s * t.v.n, d: t.v.d }); else nums = sub(nums, { n: t.s * t.v.n, d: t.v.d }); });
      if (!coef.n) return null;
      return div(neg(nums), coef);
    },
    /** True when one side is just the unknown and the other side is only numbers. */
    isolated: function (eq) {
      var lone = function (side) {
        return side.length === 1 && side[0].k === 'x' && side[0].s === 1 && side[0].v.n === 1 && side[0].v.d === 1;
      };
      var nums = function (side) { return side.length > 0 && side.every(function (t) { return t.k === 'n'; }); };
      return (lone(eq.left) && nums(eq.right)) || (lone(eq.right) && nums(eq.left));
    },
    /**
     * The rule the lesson states: from a + c·d = S we move the WHOLE product,
     * so a = S − c·d and the multiplication is still there. Used by the myth card.
     */
    demo: function (S, c, d) {
      var p = mul(c, d);
      return {
        from: 'a + ' + fmt(c) + ' \u00b7 ' + fmt(d) + ' = ' + fmt(S),
        to: 'a = ' + fmt(S) + ' ' + MINUS + ' ' + fmt(c) + ' \u00b7 ' + fmt(d),
        wrong: 'a = (' + fmt(S) + ' ' + MINUS + ' ' + fmt(c) + ') \u00b7 ' + fmt(d),
        a: fmt(sub(S, p))
      };
    }
  };
  function cloneT(t) { return { k: t.k, v: { n: t.v.n, d: t.v.d }, s: t.s }; }

  /* ============================ model: thứ tự thực hiện phép tính ============================ */
  function num(n, d) { return { t: 'n', v: frac(n, d == null ? 1 : d) }; }
  function op(s) { return { t: 'o', v: s }; }
  function pw(b, e) { return { t: 'p', base: frac(b), exp: e }; }
  function br(k) { return { t: k, v: k }; }
  var LVL = { ngoac: 'trong ngoặc', luy: 'luỹ thừa', nc: 'nhân và chia', ct: 'cộng và trừ' };
  var LVL_EN = { 'trong ngoặc': 'inside brackets', 'luỹ thừa': 'powers', 'nhân và chia': 'multiply and divide', 'cộng và trừ': 'add and subtract' };

  var opsModel = {
    RANK: { '\u00d7': 1, '\u00b7': 1, ':': 1, '+': 2, '\u2212': 2 },
    LEVELS: LVL,
    LEVELS_EN: LVL_EN,
    EXPRS: [
      { show: '10 + 36 : 2 \u00b7 3', answer: '64', toks: [num(10), op('+'), num(36), op(':'), num(2), op('\u00b7'), num(3)] },
      { show: '5 + 2 \u00b7 (8 \u2212 3\u00b2)', answer: '3', toks: [num(5), op('+'), num(2), op('\u00b7'), br('('), num(8), op(MINUS), pw(3, 2), br(')')] },
      { show: '1,2 \u2212 3\u00b2 + 7,5 : 3', answer: '\u22125,3', toks: [num(12, 10), op(MINUS), pw(3, 2), op('+'), num(75, 10), op(':'), num(3)] },
      { show: '2 \u00b7 (1,5 + 4,5) : 2\u00b2', answer: '3', toks: [num(2), op('\u00b7'), br('('), num(15, 10), op('+'), num(45, 10), br(')'), op(':'), pw(2, 2)] },
      { show: '12 : 4 : 3', answer: '1', toks: [num(12), op(':'), num(4), op(':'), num(3)] },
      { show: '12 \u00b7 0,04 \u2212 (\u22123)', answer: '3,48', toks: [num(12), op('\u00b7'), num(4, 100), op(MINUS), br('('), num(-3), br(')')] }
    ],
    num: num, op: op, pw: pw, br: br, frac: frac, fmt: fmt, sup: sup,
    depths: function (toks) {
      var d = 0;
      return toks.map(function (k) {
        if (k.t === '(') { var v = d; d++; return v; }
        if (k.t === ')') { d--; return d; }
        return d;
      });
    },
    rank: function (k) { return k.t === 'p' ? 0 : opsModel.RANK[k.v]; },
    /** Index of the operation to run next, or -1 when the expression is a single number. */
    next: function (toks) {
      var d = opsModel.depths(toks), maxD = -1;
      toks.forEach(function (k, i) { if ((k.t === 'o' || k.t === 'p') && d[i] > maxD) maxD = d[i]; });
      if (maxD < 0) return -1;
      var best = -1, bestRank = 9;
      toks.forEach(function (k, i) {
        if ((k.t !== 'o' && k.t !== 'p') || d[i] !== maxD) return;
        var r = opsModel.rank(k);
        if (r < bestRank) { bestRank = r; best = i; }
      });
      return best;
    },
    /** Rule that justifies the step: brackets first, then power, then ×/, then +,-. */
    levelOf: function (toks, i) {
      var d = opsModel.depths(toks), r = opsModel.rank(toks[i]);
      return d[i] > 0 ? LVL.ngoac : (r === 0 ? LVL.luy : (r === 1 ? LVL.nc : LVL.ct));
    },
    innerLevel: function (toks, i) {
      var r = opsModel.rank(toks[i]);
      return r === 0 ? LVL.luy : (r === 1 ? LVL.nc : LVL.ct);
    },
    /** Two operators of the same level are still pending, so the left-hand one goes first. */
    sameLevelLeft: function (toks, i) {
      var d = opsModel.depths(toks), r = opsModel.rank(toks[i]), count = 0;
      toks.forEach(function (k, j) { if ((k.t === 'o' || k.t === 'p') && d[j] === d[i] && opsModel.rank(k) === r) count++; });
      return count >= 2;
    },
    /** A negative operand needs brackets when it follows an operator. */
    argText: function (f) { return f.n < 0 ? '(' + fmt(f) + ')' : fmt(f); },
    /** Run the operation at index i: returns { toks, note, value } or null when the row is not ready. */
    applyStep: function (toks, i) {
      var k = toks[i];
      if (k.t === 'p') {
        var v = frac(Math.round(Math.pow(k.base.n / k.base.d, k.exp) * 1e6) / 1e6);
        var out = toks.slice();
        out.splice(i, 1, num(v.n, v.d));
        return { toks: opsModel.clean(out), note: fmt(k.base) + sup(k.exp) + ' = ' + fmt(v), value: v };
      }
      if (k.t !== 'o') return null;
      var a = toks[i - 1], b = toks[i + 1];
      if (!a || !b || a.t !== 'n' || b.t !== 'n') return null;
      var r = k.v === '+' ? add(a.v, b.v) : k.v === MINUS ? sub(a.v, b.v) : k.v === '\u00b7' || k.v === '\u00d7' ? mul(a.v, b.v) : div(a.v, b.v);
      if (!r) return null;
      var out2 = toks.slice();
      out2.splice(i - 1, 3, num(r.n, r.d));
      return { toks: opsModel.clean(out2), note: opsModel.argText(a.v) + ' ' + k.v + ' ' + opsModel.argText(b.v) + ' = ' + fmt(r), value: r };
    },
    /** "( 6 )" becomes "6"; the sign of a negative is re-bracketed by `label` when needed. */
    clean: function (toks) {
      var out = toks.slice(), guard = 0;
      while (guard++ < 12) {
        var hit = -1;
        for (var i = 0; i + 2 < out.length + 1; i++) {
          if (out[i] && out[i].t === '(' && out[i + 1] && out[i + 1].t === 'n' && out[i + 2] && out[i + 2].t === ')') { hit = i; break; }
        }
        if (hit < 0) break;
        var inner = out[hit + 1];
        out.splice(hit, 3, { t: 'n', v: { n: inner.v.n, d: inner.v.d } });
      }
      return out;
    },
    toksOf: function (e) {
      var raw = (typeof e === 'string' ? opsModel.EXPRS[0] : e).toks;
      return opsModel.foldUnary(opsModel.clean(raw.slice()));
    },
    /** A + or - that opens the row or follows an operator belongs to the number after it: 5 + −2. */
    foldUnary: function (toks) {
      var out = [];
      for (var i = 0; i < toks.length; i++) {
        var k = toks[i], prev = out[out.length - 1];
        var wantsOperand = !prev || prev.t === 'o' || prev.t === '(';
        if (wantsOperand && k.t === 'o' && (k.v === '+' || k.v === MINUS) && toks[i + 1] && toks[i + 1].t === 'n') {
          var n = toks[i + 1];
          out.push(k.v === MINUS ? { t: 'n', v: { n: -n.v.n, d: n.v.d } } : { t: 'n', v: { n: n.v.n, d: n.v.d } });
          i++;
        } else out.push(k);
      }
      return out;
    },
    /** Full trace of the expression: one entry per operation, in the order the rules force. */
    steps: function (expr) {
      var toks = opsModel.toksOf(expr).slice(), trace = [], guard = 0;
      while (guard++ < 20) {
        var i = opsModel.next(toks);
        if (i < 0) break;
        var res = opsModel.applyStep(toks, i);
        if (!res) break;
        trace.push({
          note: res.note, level: opsModel.levelOf(toks, i), inner: opsModel.innerLevel(toks, i),
          leftToRight: opsModel.sameLevelLeft(toks, i), before: opsModel.show(toks), after: opsModel.show(res.toks)
        });
        toks = res.toks;
      }
      return trace;
    },
    value: function (expr) {
      var toks = opsModel.toksOf(expr).slice(), guard = 0;
      while (guard++ < 20) {
        var i = opsModel.next(toks);
        if (i < 0) break;
        var r = opsModel.applyStep(toks, i);
        if (!r) break;
        toks = r.toks;
      }
      return toks.length === 1 && toks[0].t === 'n' ? toks[0].v : null;
    },
    /** Label of token i in its row: a negative right after an operator keeps its sheltering brackets. */
    label: function (toks, i) {
      var k = toks[i];
      if (k.t === 'p') return fmt(k.base) + sup(k.exp);
      if (k.t !== 'n') return k.v;
      var p = i > 0 ? toks[i - 1] : null;
      return (k.v.n < 0 && p && p.t === 'o') ? '(' + fmt(k.v) + ')' : fmt(k.v);
    },
    show: function (toks) {
      var out = '';
      toks.forEach(function (k, i) {
        var s = opsModel.label(toks, i);
        if (k.t === 'o') out += ' ' + s + ' ';
        else if (k.t === ')') out += s + ' ';
        else out += s + ' ';
      });
      return out.replace(/\s+/g, ' ').replace(/\(\s+/g, '(').replace(/\s+\)/g, ')').replace(/\s+/g, ' ').trim();
    }
  };

  /* ============================ widget 1: balance (explore) ============================ */
  function balance(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var W = 660, H = 254;
    var idx = 0, eq = cloneEq(eqModel.EQS[0]), moves = 0, checked = 0;
    var seen = {};

    function cloneEq(e) { return { name: e.name, want: e.want, left: e.left.map(cloneT), right: e.right.map(cloneT) }; }
    function mark(id) { if (ctx && ctx.done && !seen[id]) { seen[id] = true; ctx.done(id); } }

    KL.ui.addStyle('m7-ot', '.otrow{display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.5rem;align-items:center}' +
      '.oteq{margin-top:.4rem;font-weight:800;font-size:1.15rem;min-height:1.7rem}');

    var svg = S.create(W, H, {
      alt: { vi: 'Hai đĩa cân: các số hạng của vế trái và vế phải; bấm vào một số hạng để chuyển sang bên kia', en: 'Two pans holding the terms of each side; tap a term to move it across the equals sign' },
      maxWidth: 660
    });
    var eqLine = h('div.oteq', { 'data-role': 'eqline', 'aria-live': 'polite' });
    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var checkBtn = h('button.wk-btn', {
      type: 'button', 'data-role': 'check', onclick: function () {
        checked++;
        if (eqModel.trueFor(eq, eqModel.solve(eq))) mark('both-sides');
        draw();
      }
    });
    var newBtn = h('button.wk-btn', { type: 'button', 'data-role': 'new', onclick: function () { idx = (idx + 1) % eqModel.EQS.length; eq = cloneEq(eqModel.EQS[idx]); checked = 0; draw(); } });
    var resetBtn = h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () { eq = cloneEq(eqModel.EQS[idx]); checked = 0; draw(); } });
    checkBtn.appendChild(bi({ vi: 'Tính hai vế', en: 'Evaluate both sides' }));
    newBtn.appendChild(bi({ vi: 'Đề khác', en: 'New equation' }));
    resetBtn.appendChild(bi({ vi: 'Làm lại', en: 'Reset' }));

    host.appendChild(svg);
    host.appendChild(h('div.otrow', null, [bi({ vi: 'Bấm vào một số hạng để chuyển vế sang bên kia dấu =', en: 'Tap a term to transpose it to the other side of =' }, 'span', 'wk-label')]));
    host.appendChild(h('div.otrow', null, [checkBtn, newBtn, resetBtn]));
    host.appendChild(eqLine); host.appendChild(readout); host.appendChild(msg);

    function draw() {
      S.clear(svg);
      var root = el('g');
      root.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#f8fafc' }));
      root.appendChild(el('line', { x1: 330, y1: 58, x2: 330, y2: 236, stroke: '#cbd5e1', 'stroke-width': 3, 'stroke-dasharray': '8 6' }));
      root.appendChild(el('text', { x: 330, y: 162, 'text-anchor': 'middle', 'font-size': 34, 'font-weight': 800, fill: C.purple, text: '=' }));
      ['left', 'right'].forEach(function (side) {
        var x0 = side === 'left' ? 18 : 352, col = side === 'left' ? C.blue : C.orange;
        root.appendChild(el('rect', { x: x0, y: 80, width: 290, height: 128, rx: 14, fill: '#ffffff', stroke: col, 'stroke-width': 2.5 }));
        root.appendChild(S.biText(x0 + 145, 32, side === 'left' ? { vi: 'Vế trái', en: 'Left side' } : { vi: 'Vế phải', en: 'Right side' }, { size: 30, weight: 800, fill: col }));
        if (!eq[side].length) {
          root.appendChild(el('text', { x: x0 + 145, y: 156, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 800, fill: C.muted, text: '0' }));
        }
        eq[side].forEach(function (t, i) {
          var w = 128, gap = 10, cols = 2;
          var cx = x0 + 14 + (i % cols) * (w + gap), cy = 92 + Math.floor(i / cols) * 58;
          var g = el('g', { cursor: 'pointer' });
          g.appendChild(el('rect', { x: cx, y: cy, width: w, height: 50, rx: 12, fill: t.k === 'x' ? '#f5f3ff' : '#f8fafc', stroke: t.k === 'x' ? C.purple : col, 'stroke-width': 3 }));
          g.appendChild(el('text', { x: cx + w / 2, y: cy + 34, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 800, fill: C.ink, text: eqModel.termText(t, i === 0, eq.name) }));
          g.appendChild(el('title', { text: eqModel.termText(t, i === 0, eq.name) }));
          g.addEventListener('click', function () { move(side, i); });
          root.appendChild(g);
        });
      });
      svg.appendChild(root);
      drawEq(); drawReadout(); drawMsg();
    }
    function move(side, i) {
      var t = eq[side][i];
      eq = eqModel.moveTerm(eq, side, i);
      moves++;
      if (t.s === 1) mark('move-plus'); else mark('move-minus');
      if (eqModel.isolated(eq)) mark('isolate');
      draw();
    }
    function drawEq() { eqLine.textContent = eqModel.eqText(eq); }
    function drawReadout() {
      var sol = eqModel.solve(eq);
      var lv = eqModel.sumSide(eq, 'left', sol || frac(0)), rv = eqModel.sumSide(eq, 'right', sol || frac(0));
      var ok = eqModel.trueFor(eq, sol);
      KL.ui.clear(readout);
      readout.appendChild(h('span.wk-value', { 'data-role': 'ro-left' }, bi({ vi: 'Vế trái = ' + fmt(lv), en: 'Left side = ' + fmt(lv, 'en') })));
      readout.appendChild(h('span.wk-value', { 'data-role': 'ro-right' }, bi({ vi: 'Vế phải = ' + fmt(rv), en: 'Right side = ' + fmt(rv, 'en') })));
      /* the value of the unknown stays hidden until the child has isolated it or pressed "Evaluate both sides" */
      var shown = eqModel.isolated(eq) || checked;
      readout.appendChild(h('span.wk-value', { 'data-role': 'ro-answer' }, bi(shown
        ? { vi: eq.name + ' = ' + fmt(sol), en: eq.name + ' = ' + fmt(sol, 'en') }
        : { vi: eq.name + ' = ?', en: eq.name + ' = ?' })));
      readout.appendChild(h('span.wk-value', { 'data-role': 'ro-true' }, bi({
        vi: checked ? (ok ? 'Hai vế vẫn bằng nhau' : 'Hai vế KHÔNG bằng nhau') : 'Chưa kiểm tra',
        en: checked ? (ok ? 'Both sides still match' : 'The two sides do NOT match') : 'Not checked yet'
      })));
      readout.appendChild(h('span.wk-value', { 'data-role': 'ro-moves' }, bi({ vi: 'Đã chuyển ' + moves + ' số hạng', en: moves + ' term(s) moved' })));
    }
    var lastMsg = '';
    function drawMsg() {
      var iso = eqModel.isolated(eq);
      var t = iso
        ? { vi: 'Một vế chỉ còn ' + eq.name + ': vế kia là đáp số.', en: 'One side holds only ' + eq.name + ': the other side is the answer.' }
        : checked
          ? { vi: 'Chuyển vế xong tính lại: hai vế vẫn ra cùng một số, phép chuyển vế hợp lệ.', en: 'Recompute after moving: both sides give the same number, so the move was legal.' }
          : { vi: 'Số hạng đi qua dấu = thì ĐỔI DẤU: + thành ' + MINUS + ', ' + MINUS + ' thành +.', en: 'A term crossing the = sign FLIPS its sign: + becomes -, - becomes +.' };
      if (lastMsg === t.vi) return;
      lastMsg = t.vi;
      KL.ui.clear(msg).appendChild(bi(t));
    }
    draw();
    return { destroy: function () {} };
  }
  balance.model = eqModel;
  KL.registerWidget('m7-order-transpose/balance', balance);

  /* ============================ widget 2: ops stepper (step 3) ============================ */
  function ops(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var W = 660, H = 130;
    var idx = 0, toks = opsModel.toksOf(opsModel.EXPRS[0]).slice(), trace = [], hist = [];

    KL.ui.addStyle('m7-ot', '.otrow{display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.5rem;align-items:center}' +
      '.oteq{margin-top:.4rem;font-weight:800;font-size:1.15rem;min-height:1.7rem}');

    var svg = S.create(W, H, {
      alt: { vi: 'Dãy thẻ số và dấu của một biểu thức; thẻ đang sắp tính được tô vàng', en: 'A row of number and operator cards; the cards about to be computed are highlighted' },
      maxWidth: 660
    });
    var eqLine = h('div.oteq', { 'data-role': 'eqline' });
    var stepsBox = h('div.wk-readout', { 'data-role': 'steps' });
    var status = h('div.wk-readout', { 'data-role': 'status', 'aria-live': 'polite' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var stepBtn = h('button.wk-btn', { type: 'button', 'data-role': 'step', onclick: function () { step(); } });
    var undoBtn = h('button.wk-btn', { type: 'button', 'data-role': 'undo', onclick: function () { undo(); } });
    var newBtn = h('button.wk-btn', { type: 'button', 'data-role': 'new', onclick: function () { idx = (idx + 1) % opsModel.EXPRS.length; reset(); } });
    stepBtn.appendChild(bi({ vi: 'Tính một bước', en: 'Run one step' }));
    undoBtn.appendChild(bi({ vi: 'Hoàn tác', en: 'Undo' }));
    newBtn.appendChild(bi({ vi: 'Đổi biểu thức', en: 'New expression' }));

    host.appendChild(svg);
    host.appendChild(h('div.otrow', null, [bi({ vi: 'Thứ tự ưu tiên: ngoặc → luỹ thừa → nhân chia → cộng trừ', en: 'Priority: brackets → powers → multiply/divide → add/subtract' }, 'span', 'wk-label')]));
    host.appendChild(h('div.otrow', null, [stepBtn, undoBtn, newBtn]));
    host.appendChild(status); host.appendChild(eqLine); host.appendChild(stepsBox); host.appendChild(msg);

    function reset() { toks = opsModel.toksOf(opsModel.EXPRS[idx]).slice(); trace = []; hist = []; draw(); }
    function undo() {
      if (!hist.length) return;
      var last = hist.pop();
      toks = last.toks; trace = last.trace;
      draw();
    }
    function step() {
      var i = opsModel.next(toks);
      if (i < 0) return;
      var level = opsModel.levelOf(toks, i);
      var res = opsModel.applyStep(toks, i);
      if (!res) return;
      hist.push({ toks: toks.slice(), trace: trace.slice() });
      trace.push({ note: res.note, level: level, inner: opsModel.innerLevel(toks, i), lr: opsModel.sameLevelLeft(toks, i) });
      toks = res.toks;
      draw();
    }
    function txt(x, y, s, fill, size, anchor) {
      return el('text', { x: x, y: y, 'text-anchor': anchor || 'middle', 'font-size': size || 30, 'font-weight': 800, fill: fill || C.ink, text: s });
    }
    function draw() {
      S.clear(svg);
      var g = el('g');
      g.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#f8fafc' }));
      var i = opsModel.next(toks);
      var active = i < 0 ? [] : (toks[i].t === 'o' ? [i - 1, i, i + 1] : [i]);
      var x = 22, y = 38;
      var cards = toks.map(function (k, j) {
        var s = opsModel.label(toks, j);
        var w = s.length <= 2 ? 56 : (s.length <= 4 ? 78 : 100);
        return { s: s, w: w, j: j };
      });
      var total = cards.reduce(function (a, c) { return a + c.w; }, 0) + 8 * (cards.length - 1);
      x = Math.max(18, Math.min(x, (W - total) / 2));
      cards.forEach(function (c) {
        var on = active.indexOf(c.j) >= 0;
        var k = toks[c.j];
        var col = k.t === 'n' ? C.blue : (k.t === 'p' ? C.purple : (k.t === 'o' ? C.orange : C.muted));
        g.appendChild(el('rect', { x: x, y: y, width: c.w, height: 54, rx: 12, fill: on ? '#fef9c3' : '#ffffff', stroke: on ? C.purple : col, 'stroke-width': on ? 4 : 2.5 }));
        g.appendChild(txt(x + c.w / 2, y + 36, c.s, on ? C.purple : C.ink, 30));
        x += c.w + 8;
      });
      svg.appendChild(g);
      drawStatus(i); drawEq(); drawSteps(); drawMsg();
    }
    /* what was just computed and which level is next: HTML, so both languages show at a readable size */
    function drawStatus(i) {
      KL.ui.clear(status);
      var last = trace.length ? trace[trace.length - 1].note : null;
      status.appendChild(h('span.wk-value', { 'data-role': 'now' }, bi(i < 0
        ? { vi: 'Kết quả: ' + opsModel.show(toks), en: 'Result: ' + opsModel.show(toks).replace(/,/g, '.') }
        : last ? { vi: 'Vừa tính: ' + last, en: 'Just computed: ' + last.replace(/,/g, '.') }
          : { vi: 'Bấm "Tính một bước" để bắt đầu', en: 'Press "Run one step" to start' })));
      var lv = i < 0 ? null : opsModel.levelOf(toks, i);
      status.appendChild(h('span.wk-value', { 'data-role': 'level' }, bi(i < 0
        ? { vi: 'Chỉ còn một số', en: 'Only one number is left' }
        : { vi: 'Mức đang làm: ' + lv, en: 'Level now: ' + LVL_EN[lv] })));
    }
    function drawEq() { eqLine.textContent = opsModel.EXPRS[idx].show + '  →  ' + opsModel.show(toks); }
    function drawSteps() {
      KL.ui.clear(stepsBox);
      if (!trace.length) {
        stepsBox.appendChild(h('span.wk-value', { 'data-role': 'st-none' }, bi({ vi: 'Chưa tính bước nào', en: 'No step taken yet' })));
        return;
      }
      trace.forEach(function (t, i) {
        stepsBox.appendChild(h('span.wk-value', { 'data-role': 'st-' + i }, bi({
          vi: (i + 1) + '. ' + t.note + ' — ' + t.level + (t.lr ? ', làm từ trái sang phải' : ''),
          en: (i + 1) + '. ' + t.note.replace(/,/g, '.') + ' — ' + LVL_EN[t.level] + (t.lr ? ', left to right' : '')
        })));
      });
    }
    var lastMsg = '';
    function drawMsg() {
      var i = opsModel.next(toks), t;
      if (i < 0) t = { vi: 'Xong. Biểu thức chỉ còn một số.', en: 'Done. The expression is down to a single number.' };
      else {
        var level = opsModel.levelOf(toks, i);
        t = level === LVL.ngoac ? { vi: 'Phần sáng nằm TRONG ngoặc nên tính trước mọi phép ngoài ngoặc.', en: 'The lit part is INSIDE brackets, so it goes before every operation outside them.' }
          : level === LVL.luy ? { vi: 'Luỹ thừa đứng trước nhân và cộng: tính ' + opsModel.label(toks, i) + ' trước.', en: 'Powers beat multiplication and addition: compute ' + opsModel.label(toks, i) + ' first.' }
            : level === LVL.nc ? { vi: 'Nhân và chia cùng mức, nên làm từ TRÁI sang PHẢI.', en: 'Multiply and divide share a level, so work left to right.' }
              : { vi: 'Cộng, trừ là mức cuối: chỉ làm khi hết ngoặc, luỹ thừa, nhân chia.', en: 'Add and subtract are last: only once brackets, powers and ×/ are gone.' };
      }
      if (lastMsg === t.vi) return;
      lastMsg = t.vi;
      KL.ui.clear(msg).appendChild(bi(t));
    }
    draw();
    return { destroy: function () {} };
  }
  ops.model = opsModel;
  ops.eqModel = eqModel;
  KL.registerWidget('m7-order-transpose/ops', ops);
})(typeof window !== 'undefined' ? window : globalThis);
