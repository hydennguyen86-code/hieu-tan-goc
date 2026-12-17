/* m9-sqrt-mul-div widgets: "root-calc" (máy kiểm tra quy tắc nhân và chia căn bậc hai).
 *   - Choose operation: multiplication (×) or division (:)
 *   - Pick two numbers a, b (or press "Try negatives" to test a < 0, b < 0, or b = 0 for division)
 *   - Compares √(a · b) vs √a · √b (and √(a / b) vs √a / √b) numerically and visually.
 * Pure model: KL.widgets['m9-sqrt-mul-div/root-calc'].model (no DOM, unit-testable).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var MINUS = '−';

  function isqrt(n) {
    if (typeof n !== 'number' || !isFinite(n) || n < 0 || Math.floor(n) !== n) return null;
    var r = Math.floor(Math.sqrt(n));
    while (r * r > n) r--;
    while ((r + 1) * (r + 1) <= n) r++;
    return r;
  }
  function isPerfectSquare(n) { var r = isqrt(n); return r !== null && r * r === n; }

  function sqrt(x) {
    if (typeof x !== 'number' || !isFinite(x) || x < 0) return null;
    if (isPerfectSquare(x)) return isqrt(x);
    return Math.sqrt(x);
  }

  function defined(a, b, op) {
    if (op === 'div') {
      var lhsOk = typeof a === 'number' && typeof b === 'number' && isFinite(a) && isFinite(b) && b !== 0 && (a / b) >= 0;
      var rhsOk = typeof a === 'number' && typeof b === 'number' && isFinite(a) && isFinite(b) && a >= 0 && b > 0;
      return { lhs: lhsOk, rhs: rhsOk, both: lhsOk && rhsOk };
    }
    var mLhs = typeof a === 'number' && typeof b === 'number' && isFinite(a) && isFinite(b) && (a * b) >= 0;
    var mRhs = typeof a === 'number' && typeof b === 'number' && isFinite(a) && isFinite(b) && a >= 0 && b >= 0;
    return { lhs: mLhs, rhs: mRhs, both: mLhs && mRhs };
  }

  function productRule(a, b) {
    var def = defined(a, b, 'mul');
    var lhs = def.lhs ? sqrt(a * b) : null;
    var rhs = def.rhs ? sqrt(a) * sqrt(b) : null;
    var eq = lhs !== null && rhs !== null && Math.abs(lhs - rhs) < 1e-9;
    return { a: a, b: b, op: 'mul', lhs: lhs, rhs: rhs, defined: def, equal: eq };
  }

  function quotientRule(a, b) {
    var def = defined(a, b, 'div');
    var lhs = def.lhs ? sqrt(a / b) : null;
    var rhs = def.rhs ? sqrt(a) / sqrt(b) : null;
    var eq = lhs !== null && rhs !== null && Math.abs(lhs - rhs) < 1e-9;
    return { a: a, b: b, op: 'div', lhs: lhs, rhs: rhs, defined: def, equal: eq };
  }

  function check(a, b, op) {
    return op === 'div' ? quotientRule(a, b) : productRule(a, b);
  }

  function fmt(x, places, sep) {
    if (x === null || x === undefined || !isFinite(x)) return '?';
    var neg = x < 0, v = Math.abs(x);
    if (Math.abs(v - Math.round(v)) < 1e-9) return (neg && Math.round(v) !== 0 ? MINUS : '') + String(Math.round(v));
    var s = places == null ? String(Math.round(v * 1000) / 1000) : v.toFixed(places);
    if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return (neg && Number(s) !== 0 ? MINUS : '') + s.replace('.', sep);
  }
  function formatVi(x, places) { return fmt(x, places, ','); }
  function formatEn(x, places) { return fmt(x, places, '.'); }

  var model = {
    A_VALUES: [2, 4, 8, 9, 18, 25, 50],
    B_VALUES: [2, 4, 8, 9, 16, 25],
    isqrt: isqrt,
    isPerfectSquare: isPerfectSquare,
    sqrt: sqrt,
    defined: defined,
    productRule: productRule,
    quotientRule: quotientRule,
    check: check,
    formatVi: formatVi,
    formatEn: formatEn
  };

  function rootCalc(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', GREEN = '#15803d', PURPLE = '#6d28d9', RED = '#dc2626';
    var st = { op: 'mul', a: 4, b: 9 };

    KL.ui.addStyle('m9-sqrt-mul-div', '.m9sm-lab .wk-seg button{min-height:44px;min-width:44px}.m9sm-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;margin-top:.6rem;align-items:flex-end}' +
      '.m9sm-lab .wk-readout{flex-direction:column;align-items:flex-start}.m9sm-big{font-size:1.05rem}.m9sm-neg{border-color:#dc2626!important;color:#dc2626!important}');
    var wrap = h('div.m9sm-lab');
    host.appendChild(wrap);
    function same(s) { return { vi: s, en: s }; }
    function pnum(n) { return n < 0 ? '(' + MINUS + Math.abs(n) + ')' : String(n); }
    function snum(n) { return n < 0 ? MINUS + Math.abs(n) : String(n); }

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); redraw(); } }, bi(o.label)));
        });
      }
      draw();
      var g = h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
      g.redraw = draw;
      return g;
    }

    var opSeg = seg({ vi: 'Phép tính', en: 'Operation' }, [
      { value: 'mul', label: { vi: 'Nhân (×)', en: 'Multiply (×)' } },
      { value: 'div', label: { vi: 'Chia (:)', en: 'Divide (:)' } }
    ], function () { return st.op; }, function (v) {
      st.op = v;
      if (st.a < 0 || st.b <= 0) { st.a = v === 'div' ? 50 : 4; st.b = v === 'div' ? 2 : 9; }
    }, 'op');

    var negBtn = h('button.m9sm-neg', { type: 'button', 'data-role': 'try-neg',
      onclick: function () {
        if (st.op === 'div') { st.a = -16; st.b = -4; }
        else { st.a = -4; st.b = -9; }
        redraw();
      } }, bi({ vi: 'Thử số âm', en: 'Try negatives' }));

    wrap.appendChild(h('div.wk-controls', null, [opSeg, h('div.wk-group', null, [bi({ vi: 'Bẫy dấu', en: 'Sign trap' }, 'span', 'wk-label'), h('div.wk-seg', null, [negBtn])])]));

    var svg = S.create(340, 210, { alt: { vi: 'So sánh hai vế quy tắc khai căn bậc hai của tích hoặc thương', en: 'Comparing both sides of the square-root product or quotient rule' }, maxWidth: 460 });
    wrap.appendChild(svg);

    var segA = seg(same('a ='), model.A_VALUES.map(function (n) { return { value: n, label: same(String(n)) }; }), function () { return st.a; }, function (v) { st.a = v; }, 'a');
    var segB = seg(same('b ='), model.B_VALUES.map(function (n) { return { value: n, label: same(String(n)) }; }), function () { return st.b; }, function (v) { st.b = v; }, 'b');
    wrap.appendChild(h('div.m9sm-row', null, [segA, segB]));

    var out = h('div.wk-readout', { 'data-role': 'out' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(out); wrap.appendChild(msg);

    function text(x, y, s, fill, size, anchor, role) {
      svg.appendChild(el('text', { x: x, y: y, 'text-anchor': anchor || 'middle', 'font-size': size || 18, 'font-weight': 800, fill: fill || INK,
        stroke: '#fff', 'stroke-width': 3, 'paint-order': 'stroke', 'stroke-linejoin': 'round', text: s, 'data-role': role || null }));
    }

    function redraw() {
      [opSeg, segA, segB].forEach(function (g) { g.redraw(); });
      S.clear(svg);
      var res = model.check(st.a, st.b, st.op);
      var isMul = st.op === 'mul';
      var sym = isMul ? ' · ' : ' : ';
      var lhsExpr = '√(' + pnum(st.a) + sym + pnum(st.b) + ')';
      var rhsExpr = '√' + pnum(st.a) + sym + '√' + pnum(st.b);
      var lhsValEn = res.lhs !== null ? formatEn(res.lhs, 2) : '?';
      var rhsValEn = res.rhs !== null ? formatEn(res.rhs, 2) : '?';
      var lhsValVi = res.lhs !== null ? formatVi(res.lhs, 2) : '?';
      var rhsValVi = res.rhs !== null ? formatVi(res.rhs, 2) : '?';

      /* Two comparison boxes: LHS (left) and RHS (right) */
      var leftColor = res.defined.lhs ? GREEN : RED;
      var rightColor = res.defined.rhs ? BLUE : RED;
      svg.appendChild(el('rect', { x: 10, y: 24, width: 142, height: 156, rx: 14, fill: res.defined.lhs ? '#f0fdf4' : '#fef2f2', stroke: leftColor, 'stroke-width': 3, 'data-role': 'lhs-box' }));
      svg.appendChild(el('rect', { x: 188, y: 24, width: 142, height: 156, rx: 14, fill: res.defined.rhs ? '#eff6ff' : '#fef2f2', stroke: rightColor, 'stroke-width': 3, 'data-role': 'rhs-box' }));

      text(81, 66, lhsExpr, INK, 18, 'middle', 'lhs-expr');
      text(259, 66, rhsExpr, INK, 18, 'middle', 'rhs-expr');

      /* Middle step */
      if (isMul && res.defined.lhs) {
        text(81, 108, '= √' + (st.a * st.b), MUTED, 18);
      } else if (!isMul && res.defined.lhs) {
        var q = st.a / st.b;
        var qTxt = Math.abs(q - Math.round(q)) < 1e-9 ? String(Math.round(q)) : (Math.abs(st.a) + '/' + Math.abs(st.b));
        text(81, 108, '= √(' + qTxt + ')', MUTED, 18);
      } else {
        text(81, 108, '×', RED, 24);
      }

      if (res.defined.rhs) {
        var sa = model.isPerfectSquare(st.a) ? String(model.isqrt(st.a)) : '√' + st.a;
        var sb = model.isPerfectSquare(st.b) ? String(model.isqrt(st.b)) : '√' + st.b;
        text(259, 108, '= ' + sa + sym + sb, MUTED, 18);
      } else {
        text(259, 108, '×', RED, 24);
      }

      /* Final values (language-neutral whole or symbolic; decimals shown in HTML readout) */
      var lhsDisp = res.lhs === null ? '?' : (Math.abs(res.lhs - Math.round(res.lhs)) < 1e-9 ? String(Math.round(res.lhs)) : '≈ ' + lhsValEn);
      var rhsDisp = res.rhs === null ? '?' : (Math.abs(res.rhs - Math.round(res.rhs)) < 1e-9 ? String(Math.round(res.rhs)) : '≈ ' + rhsValEn);
      text(81, 154, res.lhs !== null ? '= ' + lhsDisp : '?', leftColor, 22, 'middle', 'lhs-val');
      text(259, 154, res.rhs !== null ? '= ' + rhsDisp : '?', rightColor, 22, 'middle', 'rhs-val');

      /* Centre sign: = or ≠ */
      text(170, 112, res.equal ? '=' : '≠', res.equal ? PURPLE : RED, 30, 'middle', 'cmp-sign');

      /* Readout & message in HTML */
      KL.ui.clear(out);
      if (res.equal) {
        out.appendChild(bi({ vi: lhsExpr + ' = ' + lhsValVi + '   và   ' + rhsExpr + ' = ' + rhsValVi,
          en: lhsExpr + ' = ' + lhsValEn + '   and   ' + rhsExpr + ' = ' + rhsValEn }, 'span', 'wk-value m9sm-big'));
      } else {
        out.appendChild(bi({ vi: lhsExpr + ' = ' + lhsValVi + ', nhưng ' + rhsExpr + ' không xác định!',
          en: lhsExpr + ' = ' + lhsValEn + ', but ' + rhsExpr + ' is not defined!' }, 'span', 'wk-value m9sm-big'));
      }

      KL.ui.clear(msg);
      if (!res.defined.rhs) {
        msg.appendChild(bi({
          vi: 'Với a = ' + snum(st.a) + ', b = ' + snum(st.b) + ': vế trái vẫn dương nên căn xác định (= ' + lhsValVi + '), nhưng vế phải có căn bậc hai của số âm nên vô nghĩa. Quy tắc chỉ đúng khi A ≥ 0 và B ≥ 0 (với phép chia cần B > 0).',
          en: 'With a = ' + snum(st.a) + ', b = ' + snum(st.b) + ': the left side is positive so its root exists (= ' + lhsValEn + '), but the right side asks for the square root of a negative number. The rule needs A ≥ 0 and B ≥ 0 (and B > 0 for division).'
        }));
      } else if (isMul && !model.isPerfectSquare(st.a) && !model.isPerfectSquare(st.b) && model.isPerfectSquare(st.a * st.b)) {
        msg.appendChild(bi({
          vi: 'Cả ' + st.a + ' và ' + st.b + ' đều không chính phương, nhưng gộp lại thành √(' + (st.a * st.b) + ') = ' + lhsValVi + ' lại ra số nguyên đẹp! Quy tắc dùng được cả hai chiều.',
          en: 'Neither ' + st.a + ' nor ' + st.b + ' is a perfect square, yet joining them gives √(' + (st.a * st.b) + ') = ' + lhsValEn + ', a clean whole number! The rule works both ways.'
        }));
      } else if (isMul) {
        msg.appendChild(bi({
          vi: 'Hai vế bằng nhau vì cả a và b đều không âm. Khi a, b là số chính phương, tách căn giúp tính nhẩm rất nhanh.',
          en: 'Both sides match because a and b are non-negative. When a and b are perfect squares, splitting the root makes mental calculation fast.'
        }));
      } else {
        msg.appendChild(bi({
          vi: 'Với a ≥ 0 và b > 0, chia hai căn bậc hai bằng căn bậc hai của thương. Thử a = 50, b = 2 để thấy gộp căn tiện lợi ra sao.',
          en: 'For a ≥ 0 and b > 0, dividing two square roots equals the root of the quotient. Try a = 50, b = 2 to see how handy joining roots is.'
        }));
      }

      /* Auto-tick explore tasks */
      if (res.equal && isMul && model.isPerfectSquare(st.a) && model.isPerfectSquare(st.b)) ctx.done('mul-split');
      if (res.equal && isMul && !model.isPerfectSquare(st.a) && !model.isPerfectSquare(st.b) && model.isPerfectSquare(st.a * st.b)) ctx.done('mul-join');
      if (res.equal && !isMul) ctx.done('div-rule');
      if (!res.defined.rhs && res.defined.lhs) ctx.done('neg-trap');
    }

    redraw();
    return { destroy: function () {} };
  }

  rootCalc.model = model;
  KL.registerWidget('m9-sqrt-mul-div/root-calc', rootCalc);
})(typeof window !== 'undefined' ? window : globalThis);
