/* [Claude] m7-polynomial-division widgets: "long-div" = phép chia đa thức một biến, đặt tính như chia số
 * (Toán 7 tập hai, Chương VII Bài 28, Kết nối tri thức). Layout follows the SGK: the dividend on the left, a vertical
 * bar, the divisor top right with the quotient under it; each product is written under the line it is taken from, with
 * a "−" on the left, then a rule and the new remainder (dư thứ nhất, dư thứ hai, ...). A missing degree is a gap.
 *
 * Pure model: KL.widgets['m7-polynomial-division/long-div'].model — no DOM, unit-testable.
 * A polynomial is an array of coefficients ASCENDING by degree: 2x − 1 -> [-1, 2]; x³ − 1 -> [-1, 0, 0, 1].
 * Every function returns a NEW trimmed array and never edits its arguments.
 * Predict → manipulate → explain: the child CHOOSES the next quotient term (predict), the widget multiplies and
 * subtracts on the child's presses (manipulate) and says why it stops or why a wrong term fails (explain).
 * Worded instructions live in HTML (wk-msg / wk-value / wk-label); the 640-wide SVG carries formulas only, size ≥ 30.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var MINUS = '−';
  var SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };

  function sup(n) { return String(n).split('').map(function (d) { return SUP[d]; }).join(''); }
  function clean(v) { var a = Math.abs(v) < 1e-9 ? 0 : +v.toFixed(9); return a === 0 ? 0 : a; }
  function num(v, lang) {
    var s = String(Math.abs(clean(v)));
    if (lang !== 'en') s = s.replace('.', ',');
    return (v < 0 ? MINUS : '') + s;
  }
  function power(e) { return e === 0 ? '' : 'x' + (e > 1 ? sup(e) : ''); }
  function trim(P) {
    var q = (P || []).map(clean);
    while (q.length && q[q.length - 1] === 0) q.pop();
    return q;
  }
  /** |c|x^e without its sign: "3x²", "x", "7". */
  function body(c, e, lang) { var a = Math.abs(c); return ((a === 1 && e > 0) ? '' : num(a, lang)) + power(e); }
  /** one term with its own sign: "−2x³", "5x". */
  function termText(c, e, lang) { return clean(c) === 0 ? '' : (c < 0 ? MINUS : '') + body(c, e, lang); }

  var model = {
    MINUS: MINUS,
    /** The divisions the widget offers (the lesson and the tests use the same ones). */
    PROBLEMS: [
      { id: 'exact', A: [6, 5, 1], B: [2, 1] },          // (x² + 5x + 6) : (x + 2) = x + 3, dư 0
      { id: 'rest', A: [5, -7, 6], B: [-1, 2] },         // (6x² − 7x + 5) : (2x − 1) = 3x − 2, dư 3
      { id: 'gap', A: [-1, 0, 0, 1], B: [-1, 1] },       // (x³ − 1) : (x − 1) = x² + x + 1, dư 0 (two gaps)
      { id: 'big', A: [-1, 5, 2], B: [3, 1] }            // (2x² + 5x − 1) : (x + 3) = 2x − 1, dư 2
    ],
    /** x values offered by the "Thử lại" buttons. */
    XS: [-2, -1, 0, 1, 2, 3],

    trim: trim, clean: clean, num: num, sup: sup, power: power, termText: termText,
    degree: function (P) { var t = trim(P); return t.length ? t.length - 1 : null; },
    lead: function (P) { var t = trim(P); return t.length ? { c: t[t.length - 1], e: t.length - 1 } : null; },
    add: function (P, Q) {
      P = P || []; Q = Q || [];
      var n = Math.max(P.length, Q.length), out = [];
      for (var i = 0; i < n; i++) out[i] = clean((P[i] || 0) + (Q[i] || 0));
      return trim(out);
    },
    neg: function (P) { return trim(P).map(function (c) { return clean(-c); }); },
    sub: function (P, Q) { return model.add(P, model.neg(Q)); },
    mul: function (P, Q) {
      P = trim(P); Q = trim(Q);
      if (!P.length || !Q.length) return [];
      var out = [], i, j;
      for (i = 0; i < P.length + Q.length - 1; i++) out[i] = 0;
      for (i = 0; i < P.length; i++) for (j = 0; j < Q.length; j++) out[i + j] = clean(out[i + j] + P[i] * Q[j]);
      return trim(out);
    },
    /** a single term c·x^e as an array */
    mono: function (c, e) { var out = []; for (var i = 0; i < e; i++) out.push(0); out.push(c); return trim(out); },
    evalAt: function (P, x) {
      var t = trim(P), v = 0;
      for (var i = t.length - 1; i >= 0; i--) v = v * x + t[i];
      return clean(v);
    },
    /** ax^m : bx^n = (a : b)x^(m − n), only when m ≥ n and b ≠ 0 (SGK). null when it is not a monomial. */
    monoDiv: function (a, m, b, n) {
      if (!b || m < n) return null;
      return { c: clean(a / b), e: m - n };
    },
    /** A polynomial divided by a monomial, term by term; null when one term is not divisible (degree too small). */
    divByMono: function (A, b, n) {
      var t = trim(A), out = [];
      for (var e = 0; e < t.length; e++) {
        if (!t[e]) continue;
        var d = model.monoDiv(t[e], e, b, n);
        if (!d) return null;
        out[d.e] = d.c;
      }
      for (var i = 0; i < out.length; i++) out[i] = out[i] || 0;
      return trim(out);
    },
    /** The correct next quotient term for the current remainder R and divisor B (null when the division stops). */
    nextTerm: function (R, B) {
      var r = model.lead(R), b = model.lead(B);
      if (!r || !b || r.e < b.e) return null;
      return { c: clean(r.c / b.c), e: r.e - b.e };
    },
    /** Long division: quotient, remainder, and every step (term, product, remainder before / after). */
    divide: function (A, B) {
      B = trim(B);
      if (!B.length) throw new Error('division by the zero polynomial');
      var R = trim(A), Q = [], steps = [], guard = 0;
      for (var t = model.nextTerm(R, B); t && guard < 20; t = model.nextTerm(R, B), guard++) {
        var prod = model.mul(model.mono(t.c, t.e), B), after = model.sub(R, prod);
        if (after.length === R.length) { after = after.slice(); after[R.length - 1] = 0; after = trim(after); }   // the top term cancels exactly (no 1e-10 left over)
        steps.push({ term: t, product: prod, before: R, after: after });
        Q = model.add(Q, model.mono(t.c, t.e));
        R = after;
      }
      return { q: Q, r: R, steps: steps };
    },
    /** A = B·Q + R ? checked by coefficients. */
    identity: function (A, B, Q, R) { var d = model.sub(A, model.add(model.mul(B, Q), R)); return d.length === 0; },
    /** Three quotient-term choices for one step: the right one and two real mistakes, in a fixed order per step. */
    choices: function (R, B, k) {
      var r = model.lead(R), b = model.lead(B), ok = model.nextTerm(R, B);
      if (!ok) return [];
      var list = [{ c: ok.c, e: ok.e, why: 'ok' }];
      function push(c, e, why) {
        c = clean(c);
        if (!c) return;
        if (list.some(function (x) { return x.c === c && x.e === e; })) return;
        list.push({ c: c, e: e, why: why });
      }
      push(ok.c, r.e + b.e, 'add-exp');            // exponents added instead of subtracted
      push(r.c - b.c, ok.e, 'sub-coef');           // coefficients subtracted instead of divided
      push(-ok.c, ok.e, 'sign');                   // sign lost
      push(ok.c, ok.e + 1, 'exp');                 // fallback
      list = list.slice(0, 3);
      var rot = (k || 0) % 3;
      return list.slice(rot).concat(list.slice(0, rot));
    },
    format: function (P, lang) {
      var t = trim(P), out = '';
      for (var e = t.length - 1; e >= 0; e--) {
        if (!t[e]) continue;
        var bd = body(t[e], e, lang);
        if (!out) out = (t[e] < 0 ? MINUS : '') + bd;
        else out += (t[e] < 0 ? ' ' + MINUS + ' ' : ' + ') + bd;
      }
      return out || '0';
    },
    paren: function (P, lang) { var f = model.format(P, lang); return trim(P).filter(Boolean).length > 1 ? '(' + f + ')' : f; },
    /**
     * The written layout after `stage` presses (3 per step: term, multiply, subtract), as plain data so the lesson
     * figures and the widget draw the SAME thing. cols: degree of each column, highest first (deg A … 0).
     * rows: [{ kind: 'dividend' | 'product' | 'rest', cells: [{ e, text }], minus, rule }]; quotient: cells.
     * A cell text carries its sign the way the SGK writes it: the first term of a row "−5x³", later ones "+ 21x²".
     */
    layout: function (A, B, stage) {
      var d = model.divide(A, B), deg = model.degree(A), rows = [], qArr = [];
      if (stage === undefined || stage > d.steps.length * 3) stage = d.steps.length * 3;
      function cellsOf(P, from, showZero) {
        var t = trim(P), out = [], first = true;
        for (var e = from; e >= 0; e--) {
          var c = t[e] || 0;
          if (!c) continue;
          out.push({ e: e, c: c, text: first ? termText(c, e, 'vi') : (c < 0 ? MINUS + ' ' : '+ ') + body(c, e, 'vi') });
          first = false;
        }
        if (!out.length && showZero) out.push({ e: 0, c: 0, text: '0' });
        return out;
      }
      rows.push({ kind: 'dividend', cells: cellsOf(A, deg, true), minus: false, rule: false });
      for (var k = 0; k < d.steps.length; k++) {
        var s = d.steps[k], base = 3 * k;
        if (stage >= base + 1) qArr = model.add(qArr, model.mono(s.term.c, s.term.e));
        if (stage >= base + 2) rows.push({ kind: 'product', step: k, cells: cellsOf(s.product, model.degree(s.product), false), minus: true, rule: true });
        if (stage >= base + 3) {
          var from = s.before.length - 2;   // the leading column cancels; the rest is brought down
          var rest = cellsOf(s.after, Math.max(from, 0), true);
          rows.push({ kind: 'rest', step: k, cells: rest, minus: false, rule: false, last: k === d.steps.length - 1 });
        }
      }
      return { cols: (function () { var c = []; for (var e = deg; e >= 0; e--) c.push(e); return c; })(), rows: rows,
        divisor: model.format(B, 'vi'), quotient: qArr.length ? model.format(qArr, 'vi') : '', q: qArr,
        done: stage >= d.steps.length * 3, result: d };
    },
    /** One "Thử lại" line: A(x) against B(x)·Q(x) + R(x). */
    checkAt: function (A, B, Q, R, x) {
      var lhs = model.evalAt(A, x), rhs = clean(model.evalAt(B, x) * model.evalAt(Q, x) + model.evalAt(R, x));
      return { x: x, lhs: lhs, rhs: rhs, match: lhs === rhs };
    },
    problem: function (id) { return model.PROBLEMS.filter(function (p) { return p.id === id; })[0]; }
  };

  /* -------------------------------------------------------------- the widget -------------------------------------------------------------- */

  function longDiv(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    var W = 640;
    var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', PURPLE = '#6d28d9';
    var st = { prob: 'exact', stage: 0, wrong: null, tried: [], x: null };

    KL.ui.addStyle('m7-polynomial-division', '.pd7 .wk-seg button,.pd7 .wk-btn{min-height:48px;min-width:56px;font-size:1.1rem}' +
      '.pd7-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;margin-top:.6rem;align-items:flex-end}' +
      '.pd7-svg{background:#fff;border:2px dashed #cbd5e1;border-radius:14px}' +
      '.pd7-cands{display:flex;flex-wrap:wrap;gap:.5rem}' +
      '.pd7-cands button{min-height:52px;min-width:84px;font-size:1.25rem;font-weight:800;border-radius:12px;border:2px solid #a78bfa;background:#f5f3ff;color:#4c1d95;cursor:pointer}' +
      '.pd7-cands button.no{border-color:#b91c1c;background:#fee2e2;color:#7f1d1d}' +
      '.pd7 .wk-btn[disabled]{opacity:.45}' +
      '.pd7-chips{display:flex;flex-wrap:wrap;gap:.35rem;margin-top:.4rem}' +
      '.pd7-chip{padding:.25rem .6rem;border-radius:999px;border:2px solid #15803d;background:#dcfce7;color:#14532d;font-weight:800}' +
      '.pd7-chip.no{border-color:#b91c1c;background:#fee2e2;color:#7f1d1d}');

    var wrap = h('div.pd7');
    host.appendChild(wrap);
    var svg = S.create(W, 300, { class: 'pd7-svg', alt: { vi: 'Phép chia đa thức đặt tính như chia số: đa thức bị chia bên trái, đa thức chia bên phải, thương ở dưới đa thức chia.', en: 'Polynomial long division set out like dividing numbers: the dividend on the left, the divisor on the right, the quotient under the divisor.' } });
    wrap.appendChild(svg);

    function P() { return model.problem(st.prob); }
    function label(p, lang) { return model.paren(p.A, lang) + ' : ' + model.paren(p.B, lang); }

    var probBox = h('div.wk-seg', { role: 'group', 'data-role': 'problem' });
    function drawProbs() {
      KL.ui.clear(probBox);
      model.PROBLEMS.forEach(function (p) {
        probBox.appendChild(h('button', { type: 'button', 'data-value': p.id, 'aria-pressed': st.prob === p.id ? 'true' : 'false',
          onclick: function () { st.prob = p.id; st.stage = 0; st.wrong = null; st.tried = []; st.x = null; draw(); } },
          bi({ vi: label(p, 'vi'), en: label(p, 'en') })));
      });
    }
    var cands = h('div.pd7-cands', { 'data-role': 'cands' });
    var candGroup = h('div.wk-group', null, [bi({ vi: 'Hạng tử tiếp theo của thương là', en: 'The next term of the quotient is' }, 'span', 'wk-label'), cands]);
    var mulBtn = h('button.wk-btn', { type: 'button', 'data-role': 'mul', onclick: function () { if (st.stage % 3 === 1) { st.stage++; draw(); } } },
      bi({ vi: 'Nhân với đa thức chia', en: 'Multiply by the divisor' }));
    var subBtn = h('button.wk-btn', { type: 'button', 'data-role': 'sub', onclick: function () { if (st.stage % 3 === 2) { st.stage++; finishCheck(); draw(); } } },
      bi({ vi: 'Trừ', en: 'Subtract' }));
    var resetBtn = h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () { st.stage = 0; st.wrong = null; st.tried = []; st.x = null; draw(); } },
      bi({ vi: 'Làm lại', en: 'Start again' }));
    var quick = h('div.wk-seg', { 'data-role': 'xvals' });
    model.XS.forEach(function (v) {
      quick.appendChild(h('button.wk-btn', { type: 'button', 'data-role': 'xval', 'data-x': String(v), text: 'x = ' + num(v), onclick: function () { tryX(v); } }, []));
    });
    var checkGroup = h('div.wk-group', { 'data-role': 'check' }, [bi({ vi: 'Thử lại: chọn một giá trị của x', en: 'Check: pick a value of x' }, 'span', 'wk-label'), quick]);
    var out = h('div.wk-readout', { 'data-role': 'readout' });
    var chips = h('div.pd7-chips', { 'data-role': 'chips' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(h('div.pd7-row', null, [h('div.wk-group', null, [bi({ vi: 'Phép chia', en: 'Division' }, 'span', 'wk-label'), probBox])]));
    wrap.appendChild(h('div.pd7-row', null, [candGroup, mulBtn, subBtn, resetBtn]));
    wrap.appendChild(h('div.pd7-row', null, [checkGroup]));
    wrap.appendChild(out); wrap.appendChild(chips); wrap.appendChild(msg);

    function F(x, y, s, size, fill, anchor) { return S.t(x, y, s, s, { size: size || 30, weight: 800, fill: fill || INK, anchor: anchor || 'middle' }); }

    /* the SGK layout, drawn from model.layout */
    function picture() {
      var p = P(), L = model.layout(p.A, p.B, st.stage);
      var nC = L.cols.length, colW = nC > 3 ? 84 : 104, x0 = 52, barX = x0 + nC * colW + 14, rowH = 50, y0 = 52;
      function cx(e) { return x0 + (L.cols.indexOf(e) + 0.5) * colW; }
      var s = '', y = y0;
      L.rows.forEach(function (r, i) {
        if (r.minus) s += F(x0 - 26, y - 22, MINUS, 32, RED);
        var fill = r.kind === 'product' ? BLUE : r.kind === 'rest' ? (r.last ? GREEN : PURPLE) : INK;
        r.cells.forEach(function (c) { s += F(cx(c.e), y, c.text, 30, fill); });
        if (r.rule) {
          var lo = Math.min.apply(null, r.cells.map(function (c) { return cx(c.e) - colW / 2; }));
          s += '<line x1="' + lo + '" y1="' + (y + 14) + '" x2="' + (barX - 8) + '" y2="' + (y + 14) + '" stroke="' + INK + '" stroke-width="3"/>';
        }
        y += rowH;
      });
      var H = Math.max(y + 10, 220);
      s += '<line x1="' + barX + '" y1="' + (y0 - 38) + '" x2="' + barX + '" y2="' + (H - 14) + '" stroke="' + INK + '" stroke-width="3"/>';
      s += '<line x1="' + barX + '" y1="' + (y0 + 14) + '" x2="' + (W - 12) + '" y2="' + (y0 + 14) + '" stroke="' + INK + '" stroke-width="3"/>';
      var qx = (barX + W) / 2;
      s += F(qx, y0, L.divisor, 30, INK);
      s += F(qx, y0 + 50, L.quotient || '?', 30, L.quotient ? GREEN : MUTED);
      return { svg: s, H: H, L: L };
    }

    function finishCheck() {
      var p = P(), d = model.divide(p.A, p.B);
      if (st.stage >= d.steps.length * 3) {
        if (d.r.length === 0) ctx.done(p.id === 'gap' ? 'gap' : 'exact');
        else ctx.done('rest');
      }
    }
    function tryX(v) {
      var p = P(), d = model.divide(p.A, p.B);
      if (st.stage < d.steps.length * 3) return;
      st.x = v;
      if (!st.tried.some(function (t) { return t.x === v; })) st.tried.push(model.checkAt(p.A, p.B, d.q, d.r, v));
      if (st.tried.filter(function (t) { return t.match; }).length >= 2) ctx.done('check');
      draw();
    }
    function choose(c, k) {
      var p = P(), d = model.divide(p.A, p.B), s = d.steps[k];
      if (c.c === s.term.c && c.e === s.term.e) { st.wrong = null; st.stage++; }
      else st.wrong = { c: c, k: k };
      draw();
    }

    function draw() {
      drawProbs();
      var p = P(), d = model.divide(p.A, p.B), k = Math.floor(st.stage / 3), phase = st.stage % 3, finished = st.stage >= d.steps.length * 3;
      var pic = picture();
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + Math.round(pic.H));
      svg.innerHTML = pic.svg;

      KL.ui.clear(cands);
      if (!finished && phase === 0) {
        var R = d.steps[k].before;
        model.choices(R, p.B, k).forEach(function (c) {
          var txt = termText(c.c, c.e, 'vi');
          var isWrong = st.wrong && st.wrong.k === k && st.wrong.c.c === c.c && st.wrong.c.e === c.e;
          cands.appendChild(h('button' + (isWrong ? '.no' : ''), { type: 'button', 'data-role': 'cand', 'data-value': txt, onclick: function () { choose(c, k); } }, [txt]));
        });
      }
      candGroup.style.display = !finished && phase === 0 ? '' : 'none';
      mulBtn.disabled = !(phase === 1 && !finished);
      subBtn.disabled = !(phase === 2 && !finished);
      checkGroup.style.display = finished ? '' : 'none';

      KL.ui.clear(out); KL.ui.clear(chips);
      out.appendChild(bi({ vi: 'Thương: ' + (pic.L.quotient || '?') + (finished ? ' · Dư: ' + model.format(d.r, 'vi') : ''),
        en: 'Quotient: ' + (pic.L.q.length ? model.format(pic.L.q, 'en') : '?') + (finished ? ' · Remainder: ' + model.format(d.r, 'en') : '') }, 'span', 'wk-value'));
      st.tried.slice().sort(function (a, b) { return a.x - b.x; }).forEach(function (t) {
        chips.appendChild(h('span.pd7-chip' + (t.match ? '' : ' no'), { 'data-x': String(t.x), text: 'x = ' + num(t.x) + ': ' + num(t.lhs) + (t.match ? ' = ' : ' ≠ ') + num(t.rhs) }));
      });

      var m, lead, bl = model.lead(p.B);
      if (finished) {
        var dr = model.degree(d.r);
        if (st.tried.length) {
          var last = st.tried.filter(function (t) { return t.x === st.x; })[0];
          m = { vi: 'Tại x = ' + num(last.x) + ': A = ' + num(last.lhs) + ', còn B · Q + R = ' + num(last.rhs) + '. Hai số bằng nhau nên phép chia đúng.',
            en: 'At x = ' + num(last.x, 'en') + ': A = ' + num(last.lhs, 'en') + ' and B · Q + R = ' + num(last.rhs, 'en') + '. They are equal, so the division is right.' };
        } else if (dr === null) {
          m = { vi: 'Dư cuối cùng bằng 0: phép chia hết. Thử lại: đa thức chia nhân thương phải ra đúng đa thức bị chia. Chọn một giá trị x để thử.',
            en: 'The last remainder is 0: it divides exactly. Check: divisor times quotient must give the dividend. Pick a value of x to test it.' };
        } else {
          m = { vi: 'Dừng lại: dư ' + model.format(d.r, 'vi') + ' có bậc ' + dr + ', nhỏ hơn bậc ' + bl.e + ' của đa thức chia. Phép chia có dư. Chọn x để thử A = B · Q + R.',
            en: 'Stop: the remainder ' + model.format(d.r, 'en') + ' has degree ' + dr + ', less than the divisor\'s degree ' + bl.e + '. There is a remainder. Pick x to test A = B · Q + R.' };
        }
      } else if (phase === 0) {
        lead = model.lead(d.steps[k].before);
        if (st.wrong && st.wrong.k === k) {
          var wc = st.wrong.c, back = model.mul(model.mono(wc.c, wc.e), p.B), bl2 = model.lead(back);
          var why = wc.why === 'add-exp' ? { vi: 'Khi chia thì TRỪ số mũ: ' + lead.e + ' − ' + bl.e + ' = ' + (lead.e - bl.e) + '.', en: 'Dividing SUBTRACTS the exponents: ' + lead.e + ' − ' + bl.e + ' = ' + (lead.e - bl.e) + '.' }
            : wc.why === 'sub-coef' ? { vi: 'Hệ số phải CHIA: ' + num(lead.c) + ' : ' + num(bl.c) + ', không phải trừ.', en: 'Coefficients are DIVIDED: ' + num(lead.c, 'en') + ' ÷ ' + num(bl.c, 'en') + ', not subtracted.' }
              : { vi: 'Xem lại dấu: chia hai số cùng dấu ra số dương, khác dấu ra số âm.', en: 'Check the sign: same signs give plus, different signs give minus.' };
          m = { vi: 'Nhân thử: ' + termText(wc.c, wc.e, 'vi') + ' · ' + model.paren(p.B, 'vi') + ' có hạng tử đầu ' + termText(bl2.c, bl2.e, 'vi') + ', không khử được ' + termText(lead.c, lead.e, 'vi') + '. ' + why.vi,
            en: 'Multiply back: ' + termText(wc.c, wc.e, 'en') + ' · ' + model.paren(p.B, 'en') + ' starts with ' + termText(bl2.c, bl2.e, 'en') + ', which does not cancel ' + termText(lead.c, lead.e, 'en') + '. ' + why.en };
        } else {
          m = { vi: 'Đoán trước: lấy hạng tử bậc cao nhất ' + termText(lead.c, lead.e, 'vi') + ' chia cho ' + termText(bl.c, bl.e, 'vi') + '. Con chọn hạng tử tiếp theo của thương.',
            en: 'Predict: divide the highest term ' + termText(lead.c, lead.e, 'en') + ' by ' + termText(bl.c, bl.e, 'en') + '. Choose the next term of the quotient.' };
        }
      } else if (phase === 1) {
        var tm = d.steps[k].term;
        m = { vi: 'Đúng: ' + termText(tm.c, tm.e, 'vi') + ' viết vào thương. Bấm Nhân: ' + termText(tm.c, tm.e, 'vi') + ' nhân với cả đa thức chia.',
          en: 'Right: ' + termText(tm.c, tm.e, 'en') + ' goes into the quotient. Press Multiply: it multiplies the whole divisor.' };
      } else {
        m = { vi: 'Dòng xanh là tích, viết thẳng cột theo bậc. Bấm Trừ: đổi dấu cả dòng xanh rồi cộng. Hạng tử đầu sẽ mất.',
          en: 'The blue row is the product, lined up by degree. Press Subtract: flip every sign of the blue row and add. The first term vanishes.' };
      }
      KL.ui.clear(msg).appendChild(bi(m));
    }

    draw();
    return { destroy: function () {} };
  }
  longDiv.model = model;

  KL.registerWidget('m7-polynomial-division/long-div', longDiv);
})(typeof window !== 'undefined' ? window : globalThis);
