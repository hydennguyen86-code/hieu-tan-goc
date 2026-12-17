/* m9-radical-simplify widgets: "step-simplifier" (biến đổi căn thức từng bước có kiểm chứng giá trị).
 *   - Mode 1 (outside): simplify √n into a√b step by step (factor out largest square -> split -> simplify),
 *     displaying the decimal value before and after each step so learners see the value never changes.
 *   - Mode 2 (rationalize): rationalize k/√a or k/(√a ± b) step by step using the conjugate.
 * Pure model: KL.widgets['m9-radical-simplify/step-simplifier'].model (no DOM, unit-testable).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var MINUS = '−';

  /** Largest integer k ≥ 1 such that k² divides positive integer n. */
  function largestSquareFactor(n) {
    if (typeof n !== 'number' || !isFinite(n) || n <= 0 || Math.floor(n) !== n) return null;
    var best = 1;
    for (var k = 2; k * k <= n; k++) {
      if (n % (k * k) === 0) best = k;
    }
    return best;
  }

  /** Express √n as out·√inside with inside square-free. */
  function outside(n) {
    var k = largestSquareFactor(n);
    if (k === null) return null;
    var rem = n / (k * k);
    return { n: n, out: k, inside: rem, square: k * k, value: Math.sqrt(n) };
  }

  /** Rationalize num / (√a + b). When b = 0: num / √a = (num·√a) / a.
   *  When b ≠ 0: multiply by (√a − b) -> num·(√a − b) / (a − b²). */
  function rationalize(num, a, b) {
    b = b || 0;
    if (typeof num !== 'number' || typeof a !== 'number' || a <= 0) return null;
    if (b === 0) {
      var val0 = num / Math.sqrt(a);
      return { num: num, a: a, b: 0, denom: a, conjSign: 0, valueBefore: val0, valueAfter: (num * Math.sqrt(a)) / a };
    }
    var denom = a - b * b;
    if (denom === 0) return null;
    var before = num / (Math.sqrt(a) + b);
    var after = (num * (Math.sqrt(a) - b)) / denom;
    return { num: num, a: a, b: b, denom: denom, conjSign: -b, valueBefore: before, valueAfter: after };
  }

  /** Numeric value of a descriptor { type: 'outside', n } or { type: 'rat', num, a, b }. */
  function value(item) {
    if (!item) return null;
    if (item.type === 'outside') return item.n >= 0 ? Math.sqrt(item.n) : null;
    if (item.type === 'rat') {
      var r = rationalize(item.num, item.a, item.b || 0);
      return r ? r.valueBefore : null;
    }
    return null;
  }

  /** Verify equivalence before and after simplification. */
  function check(item) {
    if (!item) return { ok: false };
    if (item.type === 'outside') {
      var o = outside(item.n);
      if (!o) return { ok: false };
      var after = o.out * Math.sqrt(o.inside);
      return { ok: Math.abs(o.value - after) < 1e-9, before: o.value, after: after, detail: o };
    }
    if (item.type === 'rat') {
      var r = rationalize(item.num, item.a, item.b || 0);
      if (!r) return { ok: false };
      return { ok: Math.abs(r.valueBefore - r.valueAfter) < 1e-9, before: r.valueBefore, after: r.valueAfter, detail: r };
    }
    return { ok: false };
  }

  function fmt(x, places, sep) {
    if (x === null || x === undefined || !isFinite(x)) return '?';
    var neg = x < 0, v = Math.abs(x);
    var s = v.toFixed(places == null ? 3 : places);
    return (neg && Number(s) !== 0 ? MINUS : '') + s.replace('.', sep);
  }
  function formatVi(x, places) { return fmt(x, places, ','); }
  function formatEn(x, places) { return fmt(x, places, '.'); }

  var model = {
    OUTSIDE_LIST: [12, 18, 45, 48, 72, 75],
    RAT_LIST: [
      { id: 'r1', label: '1 / √2', num: 1, a: 2, b: 0 },
      { id: 'r2', label: '6 / √3', num: 6, a: 3, b: 0 },
      { id: 'r3', label: '1 / (√3 − 1)', num: 1, a: 3, b: -1 },
      { id: 'r4', label: '2 / (√5 + 1)', num: 2, a: 5, b: 1 }
    ],
    largestSquareFactor: largestSquareFactor,
    outside: outside,
    rationalize: rationalize,
    value: value,
    check: check,
    formatVi: formatVi,
    formatEn: formatEn
  };

  function stepSimplifier(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', GREEN = '#15803d', PURPLE = '#6d28d9';
    var st = { mode: 'outside', n: 12, ratId: 'r1', step: 0 };
    var seenOut = {};

    KL.ui.addStyle('m9-radical-simplify', '.m9rs-lab .wk-seg button{min-height:44px;min-width:44px}.m9rs-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;margin-top:.6rem;align-items:flex-end}' +
      '.m9rs-lab [hidden]{display:none}.m9rs-lab .wk-readout{flex-direction:column;align-items:flex-start}.m9rs-big{font-size:1.05rem}');
    var wrap = h('div.m9rs-lab');
    host.appendChild(wrap);
    function same(s) { return { vi: s, en: s }; }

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

    var modeSeg = seg({ vi: 'Phép biến đổi', en: 'Transform' }, [
      { value: 'outside', label: { vi: 'Đưa thừa số ra ngoài', en: 'Factor out' } },
      { value: 'rat', label: { vi: 'Trục căn ở mẫu', en: 'Rationalize' } }
    ], function () { return st.mode; }, function (v) { st.mode = v; st.step = 0; }, 'mode');

    var nextBtn = h('button', { type: 'button', 'data-role': 'next-step',
      onclick: function () { st.step = st.step < 2 ? st.step + 1 : 0; redraw(); } },
      bi({ vi: 'Bước tiếp →', en: 'Next step →' }));

    wrap.appendChild(h('div.wk-controls', null, [modeSeg, h('div.wk-group', null, [bi({ vi: 'Thực hiện', en: 'Step' }, 'span', 'wk-label'), h('div.wk-seg', null, [nextBtn])])]));

    var svg = S.create(340, 210, { alt: { vi: 'Các bước biến đổi biểu thức chứa căn bậc hai', en: 'Step-by-step radical simplification' }, maxWidth: 460 });
    wrap.appendChild(svg);

    var segOut = seg(same('√n ='), model.OUTSIDE_LIST.map(function (n) { return { value: n, label: same('√' + n) }; }),
      function () { return st.n; }, function (v) { st.n = v; st.step = 0; }, 'outside-pick');
    var segRat = seg({ vi: 'Biểu thức', en: 'Expression' }, model.RAT_LIST.map(function (r) { return { value: r.id, label: same(r.label) }; }),
      function () { return st.ratId; }, function (v) { st.ratId = v; st.step = 0; }, 'rat-pick');
    var rowOut = h('div.m9rs-row', null, [segOut]);
    var rowRat = h('div.m9rs-row', null, [segRat]);
    wrap.appendChild(rowOut); wrap.appendChild(rowRat);

    var out = h('div.wk-readout', { 'data-role': 'out' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(out); wrap.appendChild(msg);

    function text(x, y, s, fill, size, role) {
      svg.appendChild(el('text', { x: x, y: y, 'text-anchor': 'middle', 'font-size': size || 19, 'font-weight': 800, fill: fill || INK,
        stroke: '#fff', 'stroke-width': 3, 'paint-order': 'stroke', 'stroke-linejoin': 'round', text: s, 'data-role': role || null }));
    }

    function stepBox(y, active, done, content, role) {
      var fill = done ? '#f0fdf4' : (active ? '#ede9fe' : '#f8fafc');
      var stroke = done ? GREEN : (active ? PURPLE : '#cbd5e1');
      svg.appendChild(el('rect', { x: 16, y: y, width: 308, height: 50, rx: 12, fill: fill, stroke: stroke, 'stroke-width': active ? 3 : 2 }));
      text(170, y + 32, content, done ? GREEN : (active ? PURPLE : MUTED), 19, role);
    }

    function ratResultText(r) {
      if (r.b === 0) {
        if (r.num === r.a) return '√' + r.a;
        if (r.num % r.a === 0) return (r.num / r.a) + '√' + r.a;
        return (r.num === 1 ? '' : r.num) + '√' + r.a + ' / ' + r.a;
      }
      var sign = r.b < 0 ? ' + ' : ' ' + MINUS + ' ';
      var conj = '√' + r.a + sign + Math.abs(r.b);
      if (r.num === r.denom) return conj;
      if (r.denom % r.num === 0) return '(' + conj + ') / ' + (r.denom / r.num);
      return r.num + '(' + conj + ') / ' + r.denom;
    }

    function redraw() {
      [modeSeg, segOut, segRat].forEach(function (g) { g.redraw(); });
      rowOut.hidden = st.mode !== 'outside';
      rowRat.hidden = st.mode !== 'rat';
      S.clear(svg);

      if (st.mode === 'outside') {
        var o = model.outside(st.n);
        var s0 = '√' + o.n;
        var s1 = '= √(' + o.out + '² · ' + o.inside + ')';
        var s2 = o.inside === 1 ? '= ' + o.out : '= ' + o.out + '√' + o.inside;
        stepBox(14, st.step === 0, st.step > 0, s0, 'step-0');
        stepBox(78, st.step === 1, st.step > 1, st.step >= 1 ? s1 : '= √(?² · ?)', 'step-1');
        stepBox(142, st.step === 2, st.step === 2, st.step >= 2 ? s2 : '= ?√?', 'step-2');

        var viVal = formatVi(o.value, 3), enVal = formatEn(o.value, 3);
        KL.ui.clear(out);
        out.appendChild(bi({
          vi: 'Giá trị trước: √' + o.n + ' ≈ ' + viVal + (st.step === 2 ? '   |   Sau: ' + o.out + '√' + o.inside + ' ≈ ' + viVal + ' (không đổi!)' : ''),
          en: 'Before: √' + o.n + ' ≈ ' + enVal + (st.step === 2 ? '   |   After: ' + o.out + '√' + o.inside + ' ≈ ' + enVal + ' (unchanged!)' : '')
        }, 'span', 'wk-value m9rs-big'));

        KL.ui.clear(msg);
        if (st.step === 0) msg.appendChild(bi({ vi: 'Bấm "Bước tiếp →" để tách số chính phương lớn nhất chia hết ' + o.n + '.', en: 'Press "Next step →" to factor out the largest square dividing ' + o.n + '.' }));
        else if (st.step === 1) msg.appendChild(bi({ vi: 'Ta viết ' + o.n + ' = ' + o.square + ' · ' + o.inside + ' = ' + o.out + '² · ' + o.inside + '. Bấm tiếp để đưa ' + o.out + ' ra ngoài.', en: 'Write ' + o.n + ' = ' + o.square + ' × ' + o.inside + ' = ' + o.out + '² × ' + o.inside + '. Press again to pull ' + o.out + ' outside.' }));
        else {
          msg.appendChild(bi({ vi: 'Hoàn tất! √' + o.n + ' = ' + o.out + '√' + o.inside + '. Giá trị thập phân trước và sau hoàn toàn trùng khớp.', en: 'Done! √' + o.n + ' = ' + o.out + '√' + o.inside + '. The decimal value is identical before and after.' }));
          seenOut[st.n] = true;
          ctx.done('out-step');
          if (Object.keys(seenOut).length >= 2) ctx.done('out-second');
        }
      } else {
        var rItem = model.RAT_LIST.find(function (x) { return x.id === st.ratId; }) || model.RAT_LIST[0];
        var r = model.rationalize(rItem.num, rItem.a, rItem.b);
        var m0 = rItem.label;
        var m1 = r.b === 0
          ? '= (' + r.num + '√' + r.a + ') / (√' + r.a + ')²'
          : '= ' + (r.num === 1 ? '' : r.num) + '(√' + r.a + (r.b < 0 ? ' + ' : ' ' + MINUS + ' ') + Math.abs(r.b) + ') / (' + r.a + ' ' + MINUS + ' ' + (r.b * r.b) + ')';
        var m2 = '= ' + ratResultText(r);
        stepBox(14, st.step === 0, st.step > 0, m0, 'step-0');
        stepBox(78, st.step === 1, st.step > 1, st.step >= 1 ? m1 : '= ? / ?', 'step-1');
        stepBox(142, st.step === 2, st.step === 2, st.step >= 2 ? m2 : '= ?', 'step-2');

        var viB = formatVi(r.valueBefore, 3), enB = formatEn(r.valueBefore, 3);
        var viA = formatVi(r.valueAfter, 3), enA = formatEn(r.valueAfter, 3);
        KL.ui.clear(out);
        out.appendChild(bi({
          vi: 'Trước: ≈ ' + viB + (st.step === 2 ? '   |   Sau trục căn: ≈ ' + viA + ' (bằng nhau!)' : ''),
          en: 'Before: ≈ ' + enB + (st.step === 2 ? '   |   After: ≈ ' + enA + ' (equal!)' : '')
        }, 'span', 'wk-value m9rs-big'));

        KL.ui.clear(msg);
        if (st.step === 0) msg.appendChild(bi({ vi: 'Bấm "Bước tiếp →" để nhân cả tử và mẫu với biểu thức phù hợp làm mất căn ở mẫu.', en: 'Press "Next step →" to multiply numerator and denominator to clear the root from the denominator.' }));
        else if (st.step === 1) msg.appendChild(bi({ vi: r.b === 0 ? 'Nhân cả tử và mẫu với √' + r.a + ' để mẫu thành ' + r.a + '.' : 'Nhân cả tử và mẫu với biểu thức liên hợp để dùng hằng đẳng thức a² − b².', en: r.b === 0 ? 'Multiply top and bottom by √' + r.a + ' so the denominator becomes ' + r.a + '.' : 'Multiply top and bottom by the conjugate to apply a² − b².' }));
        else {
          msg.appendChild(bi({ vi: 'Mẫu không còn dấu căn nữa và giá trị biểu thức vẫn giữ nguyên!', en: 'The denominator is now rational and the value is unchanged!' }));
          if (r.b === 0) ctx.done('rat-simple');
          else ctx.done('rat-conj');
        }
      }
    }

    redraw();
    return { destroy: function () {} };
  }

  stepSimplifier.model = model;
  KL.registerWidget('m9-radical-simplify/step-simplifier', stepSimplifier);
})(typeof window !== 'undefined' ? window : globalThis);
