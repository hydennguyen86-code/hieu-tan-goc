/* [Opus-D] c7-valence widgets.
 *
 * "c7-valence/hands": every atom has as many "hands" as its valence. The child adds or removes atoms of the two
 * elements; hands of element A are joined one-to-one with hands of element B. Only when no hand is left free is
 * a compound formed, and its formula (simplest ratio) appears. Hands of A total valenceA x countA, hands of B total
 * valenceB x countB, so "no free hand" is exactly the valence rule a.x = b.y.
 *
 * Model (stated in the lesson): hands = shared electron pairs for covalent compounds; for ionic compounds (Al2O3,
 * Fe2O3, FeO) it is only a counting convention. A binary compound AxBy is assumed to have only A-B links.
 * Atomic masses: rounded school values (H 1, C 12, N 14, O 16, Na 23, Mg 24, Al 27, S 32, Cl 35.5, K 39, Ca 40, Fe 56, Cu 64).
 * The pure model is exposed as KL.widgets['c7-valence/hands'].model for unit tests.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var MASS = { H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, Al: 27, S: 32, Cl: 35.5, K: 39, Ca: 40, Fe: 56, Cu: 64 };
  var ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
  var SUB = '₀₁₂₃₄₅₆₇₈₉';
  var MAX = 6;

  /* "a" is always written first in the formula */
  var CASES = [
    { id: 'hcl', a: { sym: 'H', v: [1] }, b: { sym: 'Cl', v: [1] } },
    { id: 'ho',  a: { sym: 'H', v: [1] }, b: { sym: 'O', v: [2] } },
    { id: 'nh',  a: { sym: 'N', v: [3] }, b: { sym: 'H', v: [1] } },
    { id: 'ch',  a: { sym: 'C', v: [4] }, b: { sym: 'H', v: [1] } },
    { id: 'co',  a: { sym: 'C', v: [4] }, b: { sym: 'O', v: [2] } },
    { id: 'alo', a: { sym: 'Al', v: [3] }, b: { sym: 'O', v: [2] } },
    { id: 'feo', a: { sym: 'Fe', v: [3, 2] }, b: { sym: 'O', v: [2] } }
  ];

  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function lcm(a, b) { return a / gcd(a, b) * b; }
  function sub(n) { return n === 1 ? '' : String(n).split('').map(function (d) { return SUB[+d]; }).join(''); }

  var model = {
    MASS: MASS, ROMAN: ROMAN, CASES: CASES, MAX: MAX, gcd: gcd, lcm: lcm,
    getCase: function (id) { return CASES.filter(function (c) { return c.id === id; })[0] || CASES[0]; },
    roman: function (n) { return ROMAN[n] || String(n); },
    /** Simplest subscripts x, y for A(vA) with B(vB): vA.x = vB.y. */
    indices: function (vA, vB) { var l = lcm(vA, vB); return { x: l / vA, y: l / vB }; },
    /** Hands bookkeeping for x atoms of A (valence vA) and y atoms of B (valence vB). */
    hands: function (vA, x, vB, y) {
      var a = vA * x, b = vB * y, simple = model.indices(vA, vB), k = a === b ? x / simple.x : 0;
      return { a: a, b: b, joined: Math.min(a, b), freeA: Math.max(0, a - b), freeB: Math.max(0, b - a),
        balanced: a === b, multiple: k, minimal: a === b && k === 1 };
    },
    /** Valence of the unknown element from a formula: known valence x known count / unknown count (binary compound). */
    valenceFrom: function (vKnown, nKnown, nUnknown) { return vKnown * nKnown / nUnknown; },
    formula: function (symA, x, symB, y) { return symA + sub(x) + symB + sub(y); },
    /** parts: [{ sym, n }] -> molecular mass in amu */
    mass: function (parts) { return parts.reduce(function (s, p) { return s + MASS[p.sym] * p.n; }, 0); },
    /** % by mass of element sym in the compound, not rounded */
    percent: function (parts, sym) {
      var M = model.mass(parts), part = parts.filter(function (p) { return p.sym === sym; }).reduce(function (s, p) { return s + MASS[p.sym] * p.n; }, 0);
      return part / M * 100;
    }
  };

  function hands(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var W = 720, H = 324, YA = 90, YB = 234, R = 30;
    var caseId = 'ho', x = 1, y = 1, vFe = 3, made = {};
    KL.ui.addStyle('c7-valence', '.vh-row{display:flex;flex-wrap:wrap;gap:.6rem 1.2rem;margin-top:.5rem}' +
      '.vh-count{display:flex;align-items:center;gap:.4rem}.vh-count .wk-btn{min-width:44px;min-height:44px;font-size:1.1rem}' +
      '.vh-num{min-width:2.2rem;text-align:center;font-weight:800;font-size:1.15rem}' +
      '.vh-result{margin-top:.5rem;padding:.5rem .8rem;border-radius:12px;font-weight:800}' +
      '.vh-result.ok{background:#dcfce7;border:2px solid #16a34a}.vh-result.part{background:#fef9c3;border:2px solid #ca8a04}.vh-result.no{background:#f1f5f9;border:2px solid #cbd5e1}' +
      '.vh-formula{font-size:1.6rem;letter-spacing:.02em}');

    var svg = S.create(W, H, { alt: { vi: 'Mô hình tay nắm tay. Hàng trên là nguyên tử thứ nhất, hàng dưới là nguyên tử thứ hai. Mỗi nguyên tử có số tay bằng hoá trị, và các tay nắm lấy nhau từng đôi một', en: 'Hands model: top row holds the first element, bottom row the second; each atom has as many hands as its valence, and hands are joined in pairs' } });
    var g = el('g');
    svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#f8fafc', rx: 12 }));
    svg.appendChild(g);

    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var result = h('div.vh-result.no', { 'data-role': 'result', 'aria-live': 'polite' });
    var numA = h('span.vh-num', { 'data-role': 'count-a' }), numB = h('span.vh-num', { 'data-role': 'count-b' });
    var labA = h('span.wk-label'), labB = h('span.wk-label');

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options().forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      return { node: h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]), draw: draw };
    }
    var caseSeg = seg({ vi: 'Chọn cặp nguyên tố', en: 'Choose two elements' }, function () {
      return CASES.map(function (c) { var l = c.a.sym + ' – ' + c.b.sym; return { value: c.id, label: { vi: l, en: l } }; });
    }, function () { return caseId; }, function (v) { caseId = v; x = 1; y = 1; feSeg.node.hidden = v !== 'feo'; update(); }, 'case');
    var feSeg = seg({ vi: 'Hoá trị của sắt (Fe)', en: 'Valence of iron (Fe)' }, function () {
      return [{ value: 2, label: { vi: 'II', en: 'II' } }, { value: 3, label: { vi: 'III', en: 'III' } }];
    }, function () { return vFe; }, function (v) { vFe = v; x = 1; y = 1; update(); }, 'fe-valence');
    feSeg.node.hidden = true;

    function counter(lab, num, role, get, set) {
      return h('div.wk-group', null, [lab, h('div.vh-count', null, [
        h('button.wk-btn', { type: 'button', 'data-role': 'minus-' + role, 'aria-label': KL.i18n.plain({ vi: 'Bớt một nguyên tử', en: 'Remove one atom' }), onclick: function () { if (get() > 1) { set(get() - 1); update(); } } }, '−'),
        num,
        h('button.wk-btn', { type: 'button', 'data-role': 'plus-' + role, 'aria-label': KL.i18n.plain({ vi: 'Thêm một nguyên tử', en: 'Add one atom' }), onclick: function () { if (get() < MAX) { set(get() + 1); update(); } } }, '+')
      ])]);
    }

    host.appendChild(h('div.wk-controls', null, [caseSeg.node, feSeg.node]));
    host.appendChild(svg);
    host.appendChild(h('div.vh-row', null, [
      counter(labA, numA, 'a', function () { return x; }, function (v) { x = v; }),
      counter(labB, numB, 'b', function () { return y; }, function (v) { y = v; })
    ]));
    host.appendChild(readout);
    host.appendChild(result);

    function cur() {
      var c = model.getCase(caseId);
      return { c: c, vA: c.id === 'feo' ? vFe : c.a.v[0], vB: c.b.v[0] };
    }

    function spread(n, i) { var span = Math.min(W - 120, n * 120); return W / 2 - span / 2 + span * (i + 0.5) / n; }
    function handTips(cx, cy, v, down) {
      var out = [], fan = v === 1 ? 0 : Math.min(130, 40 * (v - 1));
      for (var k = 0; k < v; k++) {
        var ang = (down ? 270 : 90) + (v === 1 ? 0 : (-fan / 2 + fan * k / (v - 1))) * (down ? -1 : 1);
        out.push({ base: S.polar(cx, cy, R, ang), tip: S.polar(cx, cy, R + 24, ang) });
      }
      return out;
    }

    function draw(k) {
      S.clear(g);
      var o = cur(), tipsA = [], tipsB = [];
      var colA = '#ccfbf1', colB = '#fee2e2';
      function atom(cx, cy, sym, v, fill, stroke, down, list) {
        handTips(cx, cy, v, down).forEach(function (t) { list.push(t); });
        g.appendChild(el('circle', { cx: cx, cy: cy, r: R, fill: fill, stroke: stroke, 'stroke-width': 3 }));
        g.appendChild(el('text', { x: cx, y: cy + 10, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 800, fill: '#1e293b', text: sym }));
        g.appendChild(el('text', { x: cx, y: down ? cy - R - 10 : cy + R + 28, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 800, fill: '#475569', text: model.roman(v) }));
      }
      for (var i = 0; i < x; i++) atom(spread(x, i), YA, o.c.a.sym, o.vA, colA, '#0f766e', true, tipsA);
      for (var j = 0; j < y; j++) atom(spread(y, j), YB, o.c.b.sym, o.vB, colB, '#b91c1c', false, tipsB);
      tipsA.sort(function (p, q) { return p.tip.x - q.tip.x; });
      tipsB.sort(function (p, q) { return p.tip.x - q.tip.x; });
      var n = Math.min(tipsA.length, tipsB.length);
      function arm(t, color, dash) { g.appendChild(el('line', { x1: t.base.x, y1: t.base.y, x2: t.tip.x, y2: t.tip.y, stroke: color, 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-dasharray': dash || null })); }
      tipsA.forEach(function (t, idx) { arm(t, idx < n ? '#334155' : '#dc2626'); });
      tipsB.forEach(function (t, idx) { arm(t, idx < n ? '#334155' : '#dc2626'); });
      for (var m = 0; m < n; m++) {
        g.appendChild(el('line', { x1: tipsA[m].tip.x, y1: tipsA[m].tip.y, x2: tipsB[m].tip.x, y2: tipsB[m].tip.y, stroke: '#16a34a', 'stroke-width': 3.5, 'stroke-linecap': 'round' }));
      }
      tipsA.concat(tipsB).forEach(function (t) {
        var joined = (tipsA.indexOf(t) >= 0 ? tipsA.indexOf(t) : tipsB.indexOf(t)) < n;
        g.appendChild(el('circle', { cx: t.tip.x, cy: t.tip.y, r: joined ? 5 : 8, fill: joined ? '#16a34a' : '#fff', stroke: joined ? '#16a34a' : '#dc2626', 'stroke-width': 3 }));
      });
      if (k.freeA || k.freeB) {
        g.appendChild(S.biText(W / 2, H / 2 + 10, { vi: 'Còn ' + (k.freeA || k.freeB) + ' tay thừa (vòng đỏ)', en: (k.freeA || k.freeB) + ' free hand' + ((k.freeA || k.freeB) > 1 ? 's' : '') + ' left (red rings)' }, { size: 30, weight: 800, fill: '#dc2626' }));
      }
    }

    function update() {
      var o = cur(), k = model.hands(o.vA, x, o.vB, y), A = o.c.a.sym, Bs = o.c.b.sym;
      KL.ui.clear(labA).appendChild(bi({ vi: 'Số nguyên tử ' + A + ' (hoá trị ' + model.roman(o.vA) + ')', en: 'Number of ' + A + ' atoms (valence ' + model.roman(o.vA) + ')' }));
      KL.ui.clear(labB).appendChild(bi({ vi: 'Số nguyên tử ' + Bs + ' (hoá trị ' + model.roman(o.vB) + ')', en: 'Number of ' + Bs + ' atoms (valence ' + model.roman(o.vB) + ')' }));
      numA.textContent = String(x); numB.textContent = String(y);
      KL.ui.clear(readout);
      readout.appendChild(bi({ vi: 'Tay của ' + A + ': ' + model.roman(o.vA) + ' × ' + x + ' = ' + k.a, en: 'Hands of ' + A + ': ' + model.roman(o.vA) + ' x ' + x + ' = ' + k.a }, 'span', 'wk-value'));
      readout.appendChild(bi({ vi: 'Tay của ' + Bs + ': ' + model.roman(o.vB) + ' × ' + y + ' = ' + k.b, en: 'Hands of ' + Bs + ': ' + model.roman(o.vB) + ' x ' + y + ' = ' + k.b }, 'span', 'wk-value'));
      draw(k);
      KL.ui.clear(result);
      var simple = model.indices(o.vA, o.vB), f = model.formula(A, simple.x, Bs, simple.y);
      if (!k.balanced) {
        result.className = 'vh-result no';
        var who = k.freeA ? A : Bs;
        result.appendChild(bi({ vi: 'Chưa thành hợp chất vì còn ' + (k.freeA || k.freeB) + ' tay của ' + who + ' chưa có ai nắm. Con thêm hoặc bớt nguyên tử cho tới khi không còn tay nào thừa.',
          en: 'Not a compound yet: ' + (k.freeA || k.freeB) + ' hand' + ((k.freeA || k.freeB) > 1 ? 's' : '') + ' of ' + who + ' still free. Add or remove atoms until no hand is left free.' }));
      } else if (k.minimal) {
        result.className = 'vh-result ok';
        result.appendChild(h('div.vh-formula', { 'data-role': 'formula', text: f }));
        result.appendChild(bi({ vi: 'Không còn tay nào thừa, nên thành hợp chất ' + f + '. Kiểm tra: ' + model.roman(o.vA) + ' × ' + x + ' = ' + model.roman(o.vB) + ' × ' + y + ' = ' + k.a + '.',
          en: 'Hand-balancing model: no free hands, the compound ' + f + ' is formed. Check: ' + model.roman(o.vA) + ' x ' + x + ' = ' + model.roman(o.vB) + ' x ' + y + ' = ' + k.a + '.' }));
      } else {
        result.className = 'vh-result part';
        result.appendChild(h('div.vh-formula', { 'data-role': 'formula', text: f }));
        result.appendChild(bi({ vi: 'Không còn tay thừa, nhưng ' + x + ' ' + A + ' và ' + y + ' ' + Bs + ' chỉ là ' + k.multiple + ' nhóm ' + f + ' đặt cạnh nhau. Công thức phải viết theo tỉ lệ tối giản là ' + f + ', chứ không viết ' + model.formula(A, x, Bs, y) + '.',
          en: 'No free hands, but ' + x + ' ' + A + ' and ' + y + ' ' + Bs + ' are just ' + k.multiple + ' units of ' + f + ' side by side. The formula uses the simplest ratio: ' + f + ', not ' + model.formula(A, x, Bs, y) + '.' }));
      }
      if (k.balanced) {
        if (!k.minimal) ctx.done('reduce');
        if (caseId === 'ho') ctx.done('water');
        if (caseId === 'co') ctx.done('co2');
        if (caseId === 'alo') ctx.done('al2o3');
        if (caseId === 'feo') { made['fe' + vFe] = true; if (made.fe2 && made.fe3) ctx.done('iron'); }
      }
    }

    update();
    return { destroy: function () {} };
  }
  hands.model = model;

  KL.registerWidget('c7-valence/hands', hands);

  // Pure arithmetic for the short lessons. This is a valency model, not an atomic structure model.
  function balance(item, choice) {
    var left = item.left.slice(), right = item.right.slice();
    if (Array.isArray(choice)) {
      left[0] = choice[0];
      right[0] = choice[1];
    } else {
      left[2] = choice;
    }
    var a = left[0] * left[2], b = right[0] * right[2];
    var x = left[0], y = right[0];
    while (y) { var next = x % y; x = y; y = next; }
    var common = Array.isArray(choice) && x > 1;
    return { left: left, right: right, a: a, b: b, equal: a === b, ok: a === b && !common };
  }

  function shortBalance(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    function label(vi, en) { return { vi: vi, en: en }; }
    function tiles(row, total) {
      return h('div', null, [
        h('strong', null, row[0] + ' ' + row[1] + ' × ' + row[2] + ' = ' + total),
        h('div', { 'aria-hidden': 'true' }, Array.from({ length: total }, function () {
          return h('span', { style: 'display:inline-block;width:.8em;height:.8em;margin:.12em;background:#0369a1;border-radius:.15em' });
        }))
      ]);
    }
    (ctx.props.cases || []).forEach(function (item) {
      var result = h('div', { role: 'status' });
      var buttons = item.options.map(function (option, i) {
        return h('button.btn', { type: 'button', 'data-role': 'balance-option', 'data-choice': String(i), onclick: function () {
          var model = balance(item, option);
          ui.clear(result);
          result.appendChild(h('div.row', null, [tiles(model.left, model.a), tiles(model.right, model.b)]));
          var message = model.ok ? label('Hai tổng bằng nhau. Con đã tìm được đáp án.', 'The totals are equal. You found the answer.')
            : model.equal ? label('Hai tổng bằng nhau. Con thử dùng ít nguyên tử hơn ở cả hai phía.', 'The totals are equal. Try using fewer atoms on both sides.')
              : label('Hai tổng chưa bằng nhau. Con nhìn số ô rồi thử lựa chọn khác.', 'The totals differ. Compare the tiles and try another choice.');
          result.appendChild(bi(message, 'p'));
          result.setAttribute('data-correct', model.ok ? '1' : '0');
          if (model.ok) ctx.done(item.id);
        } }, Array.isArray(option) ? option[0] + ' : ' + option[1] : ['','I','II','III','IV','V','VI'][option]);
      });
      host.appendChild(h('section.card', { 'data-balance-case': item.id }, [
        h('strong', null, item.formula), bi(item.text, 'p'), h('div.row', null, buttons), result
      ]));
    });
  }
  shortBalance.model = { balance: balance };
  ['c7-valence-read', 'c7-formula-write', 'c7-formula-check'].forEach(function (id) {
    KL.registerWidget(id + '/balance', shortBalance);
  });
})(typeof window !== 'undefined' ? window : globalThis);
