/* [Qoder-dot10] m7-powers widget.
 *
 * "m7-powers/machine": a power machine. The child picks a base (from a seeded row of chips that
 *   includes negative fractions) and a natural exponent, and DISCOVERS:
 *   - x^n is a product of exactly n equal factors (the picture draws n chips, no more, no less),
 *   - a negative base with an even exponent gives a positive result, an odd exponent gives negative,
 *   - (-a)^n and -a^n are different numbers whenever n is even (bracket-compare mode).
 * Pure model (no DOM) is exposed as KL.widgets['m7-powers/machine'].model for unit tests.
 * All instructions and numbers go through HTML (wk-msg / wk-value / wk-label); SVG text stays >= 28.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var MINUS = '\u2212', SUP = ['\u2070', '\u00b9', '\u00b2', '\u00b3', '\u2074', '\u2075', '\u2076', '\u2077', '\u2078', '\u2079'];

  function sup(k) { return String(k).split('').map(function (c) { return SUP[+c]; }).join(''); }

  var model = {
    MIN_EXP: 0, MAX_EXP: 6,
    /** Seeded row of bases the child can pick: negative fractions first, then integers. */
    BASES: [{ n: -2, d: 3 }, { n: 2, d: 3 }, { n: -1, d: 2 }, { n: -2, d: 1 }, { n: 3, d: 1 }, { n: 1, d: 2 }, { n: -4, d: 1 }],
    gcd: function (a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; },
    /** Lowest terms, denominator always positive. */
    frac: function (n, d) {
      d = d == null ? 1 : d; if (!d) return null;
      if (d < 0) { n = -n; d = -d; }
      var g = model.gcd(n, d); return { n: n / g, d: d / g };
    },
    mul: function (a, b) { return model.frac(a.n * b.n, a.d * b.d); },
    /** (n/d)^k, k a natural number. */
    pow: function (base, k) {
      var f = model.frac(base.n, base.d == null ? 1 : base.d);
      if (!f || k < 0) return null;
      return model.frac(Math.pow(f.n, k), Math.pow(f.d, k));
    },
    /** Label of one factor, always in brackets: "(−2/3)", "(−2)". */
    factor: function (base) {
      var f = model.frac(base.n, base.d == null ? 1 : base.d);
      var t = f.d === 1 ? String(Math.abs(f.n)) : Math.abs(f.n) + '/' + f.d;
      return '(' + (f.n < 0 ? MINUS + t : t) + ')';
    },
    /** Result text without brackets: "4/9", "−8", "16". */
    fmt: function (f) {
      if (!f) return '0';
      var t = f.d === 1 ? String(Math.abs(f.n)) : Math.abs(f.n) + '/' + f.d;
      return (f.n < 0 ? MINUS + t : t);
    },
    /** Exactly k factor labels, joined by the multiplication dot. */
    expand: function (base, k) { var out = []; for (var i = 0; i < k; i++) out.push(model.factor(base)); return out; },
    powStr: function (base, k) {
      var f = model.frac(base.n, base.d == null ? 1 : base.d);
      var body = (f.n < 0 ? MINUS : '') + (f.d === 1 ? String(Math.abs(f.n)) : Math.abs(f.n) + '/' + f.d);
      var head = (f.n < 0 || f.d !== 1 ? '(' + body + ')' : body) + sup(k);
      return head + ' = ' + model.fmt(model.pow(base, k));
    },
    /** +1, -1, or 0; null for the undefined 0^0. */
    sign: function (base, k) {
      var f = model.frac(base.n, base.d == null ? 1 : base.d);
      if (f.n === 0 && k === 0) return null;
      if (k === 0) return 1;
      if (f.n === 0) return 0;
      return (f.n < 0 && k % 2 === 1) ? -1 : 1;
    },
    signTable: function (base, maxK) {
      var out = []; for (var k = 1; k <= maxK; k++) out.push({ k: k, sign: model.sign(base, k) }); return out;
    },
    isEven: function (k) { return k % 2 === 0; },
    /** (-a)^k versus -(a^k): the bracket question. */
    parenPair: function (a, k) {
      var pos = model.frac(Math.abs(a.n), a.d == null ? 1 : a.d);
      var withB = model.pow({ n: -pos.n, d: pos.d }, k);
      var v = model.pow(pos, k);
      var without = { n: -v.n, d: v.d };
      return { withBracket: withB, without: without, same: withB.n === without.n && withB.d === without.d };
    },
    mulSame: function (m, n) { return m + n; },
    divSame: function (m, n) { return m >= n ? m - n : null; },
    powPow: function (m, n) { return m * n; },
    /** (a*b)^k and a^k*b^k, plus whether they agree. */
    prodPow: function (a, b, k) {
      var left = model.pow(model.mul(a, b), k);
      var right = model.mul(model.pow(a, k), model.pow(b, k));
      return { left: left, right: right, equal: left.n === right.n && left.d === right.d };
    },
    sameBase: function (base, m, n, op) {
      var e = op === 'mul' ? model.mulSame(m, n) : model.divSame(m, n);
      return e == null ? null : { exp: e, value: model.pow(base, e) };
    },
    /** Decimal text: exact when it terminates within 3 places, else rounded to 2 with ~. */
    decText: function (f) {
      if (!f) return { vi: '0', en: '0' };
      var v = f.n / f.d, r = Math.round(v * 1000) / 1000;
      var exact = Math.abs(r - v) < 1e-12;
      var s = exact ? String(+r.toFixed(3)) : v.toFixed(2);
      var pre = exact ? '' : '\u2248';
      return { vi: pre + s.replace('.', ',').replace('-', MINUS), en: pre + s.replace('-', MINUS) };
    }
  };

  function machine(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var W = 660, H = 210;
    var biIdx = 0, k = 2, paren = false, touched = false;
    var seen = { frac: false, even: false, odd: false, diff: false };

    KL.ui.addStyle('m7-powers', '.mp-row{display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.5rem;align-items:center}' +
      '.mp-chipbtn{font-weight:800}.mp-eq{margin-top:.4rem;font-weight:800;font-size:1.05rem;min-height:1.6rem}');

    function base() { return model.BASES[biIdx]; }
    var svg = S.create(W, H, {
      alt: { vi: 'Máy luỹ thừa: vẽ đúng số thừa số bằng nhau của cơ số đã chọn', en: 'Power machine: draws exactly as many equal factors as the exponent' }, maxWidth: 660
    });
    var eqLine = h('div.mp-eq', { 'data-role': 'eqline', 'aria-live': 'polite' });
    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    var baseBox = h('div.mp-row', { 'data-role': 'bases' });
    model.BASES.forEach(function (b, i) {
      baseBox.appendChild(h('button.wk-btn.mp-chipbtn', {
        type: 'button', 'data-value': String(i), 'aria-pressed': i === biIdx ? 'true' : 'false',
        onclick: function () { setBase(i); }
      }, [bLabel(b)]));
    });
    function bLabel(b) {
      var f = model.frac(b.n, b.d);
      return (f.n < 0 ? MINUS : '') + Math.abs(f.n) + (f.d === 1 ? '' : '/' + f.d);
    }
    var decBtn = h('button.wk-btn', { type: 'button', 'data-role': 'exp-down', onclick: function () { setExp(k - 1); } });
    var incBtn = h('button.wk-btn', { type: 'button', 'data-role': 'exp-up', onclick: function () { setExp(k + 1); } });
    var expBox = h('span.wk-value', { 'data-role': 'exp' });
    var parenBtn = h('button.wk-btn', { type: 'button', 'data-role': 'paren', 'aria-pressed': 'false', onclick: function () { paren = !paren; touched = true; parenBtn.setAttribute('aria-pressed', String(paren)); note(); draw(); } });
    var resetBtn = h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () { biIdx = 0; k = 2; paren = false; sync(); draw(); } });
    decBtn.appendChild(bi({ vi: 'Bớt mũ', en: 'Less' })); incBtn.appendChild(bi({ vi: 'Thêm mũ', en: 'More' }));
    parenBtn.appendChild(bi({ vi: 'So sánh dấu ngoặc', en: 'Compare brackets' })); resetBtn.appendChild(bi({ vi: 'Làm lại', en: 'Reset' }));

    host.appendChild(svg);
    host.appendChild(h('div.mp-row', null, [bi({ vi: 'Cơ số', en: 'Base' }, 'span', 'wk-label'), baseBox]));
    host.appendChild(h('div.mp-row', null, [bi({ vi: 'Số mũ', en: 'Exponent' }, 'span', 'wk-label'), decBtn, expBox, incBtn]));
    host.appendChild(h('div.mp-row', null, [parenBtn, resetBtn]));
    host.appendChild(eqLine); host.appendChild(readout); host.appendChild(msg);

    function text(x, y, s, fill, size, anchor) {
      return el('text', { x: x, y: y, 'text-anchor': anchor || 'middle', 'font-size': size || 28, 'font-weight': 800, fill: fill || C.ink, text: s });
    }
    function chip(x, y, w, hh, label, stroke, fill) {
      return el('g', null, [
        el('rect', { x: x, y: y, width: w, height: hh, rx: 12, fill: fill || '#fff', stroke: stroke || C.ink, 'stroke-width': 3 }),
        el('text', { x: x + w / 2, y: y + hh / 2 + 10, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 800, fill: C.ink, text: label })
      ]);
    }
    function draw() {
      S.clear(svg);
      var b = base(), f = model.frac(b.n, b.d), neg = f.n < 0;
      svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#f8fafc' }));
      if (!paren) {
        var cols = Math.min(3, Math.max(1, k)), rows = Math.ceil(k / cols) || 1;
        var cw = 150, ch = 46, gx = 14, gy = 12;
        var x0 = (W - (cols * cw + (cols - 1) * gx)) / 2, y0 = 22;
        for (var i = 0; i < k; i++) {
          var r = Math.floor(i / cols), c = i % cols, inRow = Math.min(cols, k - r * cols);
          var sx = (W - (inRow * cw + (inRow - 1) * gx)) / 2;
          svg.appendChild(chip(sx + c * (cw + gx), y0 + r * (ch + gy), cw, ch, model.factor(b), neg ? C.red : C.blue, neg ? '#fef2f2' : '#eff6ff'));
        }
        var yBottom = y0 + rows * (ch + gy) + 10;
        if (k === 0) { svg.appendChild(text(W / 2, 70, 'x' + '\u2070' + ' = 1', C.purple, 30)); yBottom = 96; }
        else if (k === 1) { svg.appendChild(text(W / 2, 70, 'x' + '\u00b9' + ' = x', C.purple, 30)); yBottom = 96; }
        svg.appendChild(text(W / 2, yBottom + 30, '= ' + model.fmt(model.pow(b, k)), neg && model.sign(b, k) < 0 ? C.red : C.green, 30));
      } else {
        var pair = model.parenPair(b, k);
        svg.appendChild(chip(40, 26, 270, 60, '(' + bLabel({ n: -Math.abs(f.n), d: f.d }) + ')' + sup(k), C.blue, '#eff6ff'));
        svg.appendChild(chip(350, 26, 270, 60, MINUS + (f.d === 1 ? bLabel({ n: Math.abs(f.n), d: 1 }) : '(' + bLabel({ n: Math.abs(f.n), d: f.d }) + ')') + sup(k), C.orange, '#fff7ed'));
        svg.appendChild(text(W / 2, 122, model.fmt(pair.withBracket) + (pair.same ? ' = ' : ' \u2260 ') + model.fmt(pair.without),
          pair.same ? C.green : C.red, 30));
      }
      drawEq(); drawReadout(); drawMsg();
    }
    function drawEq() {
      var b = base();
      var ex = model.expand(b, k);
      eqLine.textContent = k === 0 ? model.powStr(b, 0) : ex.join(' \u00b7 ') + ' = ' + model.fmt(model.pow(b, k));
    }
    function drawReadout() {
      var b = base(), f = model.frac(b.n, b.d), v = model.pow(b, k), sg = model.sign(b, k);
      KL.ui.clear(readout);
      readout.appendChild(h('span.wk-value', { 'data-role': 'ro-val' }, bi({
        vi: f.n < 0 ? 'Cơ số âm ' + model.fmt(f) : 'Cơ số dương ' + model.fmt(f), en: (f.n < 0 ? 'Negative base ' : 'Positive base ') + model.fmt(f).replace(MINUS, '-')
      })));
      readout.appendChild(h('span.wk-value', { 'data-role': 'ro-exp' }, bi({ vi: 'Số mũ ' + k + ' \u2192 ' + k + ' thừa số', en: 'Exponent ' + k + ' \u2192 ' + k + ' factor' + (k === 1 ? '' : 's') })));
      readout.appendChild(h('span.wk-value', { 'data-role': 'ro-sign' }, bi({
        vi: 'Kết quả: ' + model.fmt(v) + ' (' + (sg === 0 ? 'bằng 0' : sg > 0 ? 'dương' : 'âm') + ')',
        en: 'Result: ' + model.fmt(v).replace(MINUS, '-') + ' (' + (sg === 0 ? 'zero' : sg > 0 ? 'positive' : 'negative') + ')'
      })));
      readout.appendChild(h('span.wk-value', { 'data-role': 'ro-dec' }, bi({ vi: 'Kiểu thập phân: ' + model.decText(v).vi, en: 'Decimal: ' + model.decText(v).en })));
      expBox.textContent = String(k);
      Array.prototype.forEach.call(baseBox.children, function (btn, i) { btn.setAttribute('aria-pressed', String(i === biIdx)); });
    }
    var lastMsg = '';
    function setMsg(t) { if (lastMsg === t.vi) return; lastMsg = t.vi; KL.ui.clear(msg).appendChild(bi(t)); }
    function drawMsg() {
      var b = base(), f = model.frac(b.n, b.d);
      if (paren) {
        var pair = model.parenPair(b, k);
        setMsg(pair.same
          ? { vi: 'Mũ lẻ: có ngoặc hay không cũng ra cùng một số. Mũ chẵn thì hai kết quả khác nhau.', en: 'With an odd exponent both ways give the same number; an even exponent makes them differ.' }
          : { vi: 'Mũ chẵn làm hai kết quả KHÁC nhau: ngoặc gộp dấu trừ vào phép nâng mũ, còn −aⁿ (không ngoặc) chỉ lấy số đối của aⁿ.', en: 'An even exponent makes the two results DIFFERENT: the bracket lifts the minus into the power, while −aⁿ only negates aⁿ.' });
        return;
      }
      if (f.n < 0) setMsg({ vi: 'Cơ số âm: đếm xem có bao nhiêu dấu trừ. Chẵn thì kết quả dương, lẻ thì âm.', en: 'Negative base: count the minus signs. An even count gives a positive result, an odd count a negative one.' });
      else if (f.d !== 1) setMsg({ vi: 'Cơ số là phân số: nâng cả tử và mẫu lên cùng số mũ.', en: 'A fraction base: raise top and bottom to the same exponent.' });
      else setMsg({ vi: 'Bấm "Thêm mũ" để xem tích dài ra. Số mũ bằng đúng số thừa số.', en: 'Press "More" to watch the product grow. The exponent equals the number of factors.' });
    }
    function note() {
      if (!touched) return;
      var b = base(), f = model.frac(b.n, b.d), sg = model.sign(b, k);
      if (f.d !== 1 && k === 3) seen.frac = true;
      if (f.n < 0 && k >= 2 && k % 2 === 0 && sg === 1) seen.even = true;
      if (f.n < 0 && k >= 1 && k % 2 === 1 && sg === -1) seen.odd = true;
      if (paren && !model.parenPair(b, k).same) seen.diff = true;
      if (seen.frac) ctx.done('expand');
      if (seen.even) ctx.done('even-sign');
      if (seen.odd) ctx.done('odd-sign');
      if (seen.diff) ctx.done('brackets');
    }
    function sync() { Array.prototype.forEach.call(baseBox.children, function (btn, i) { btn.setAttribute('aria-pressed', String(i === biIdx)); }); parenBtn.setAttribute('aria-pressed', String(paren)); }
    function setBase(i) { touched = true; biIdx = Math.max(0, Math.min(model.BASES.length - 1, i)); note(); sync(); draw(); }
    function setExp(v) { touched = true; k = Math.max(model.MIN_EXP, Math.min(model.MAX_EXP, v)); note(); draw(); }
    note(); draw();
    return { destroy: function () {} };
  }
  machine.model = model;
  KL.registerWidget('m7-powers/machine', machine);
})(typeof window !== 'undefined' ? window : globalThis);
