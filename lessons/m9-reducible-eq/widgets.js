/* m9-reducible-eq widgets (Toán 9 tập một, Chương II Bài 4, Kết nối tri thức).
 * "root-check": interactive root & domain (ĐKXĐ) tester for a rational equation.
 * Pure model: KL.widgets['m9-reducible-eq/root-check'].model (no DOM).
 * All equations and examples are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', RED = '#dc2626', ORANGE = '#ea580c';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r2(v) { return Math.round(v * 100) / 100; }

  /** Pure function: solve product equation (a*x + b)(c*x + d) = 0.
   * Returns sorted unique real roots. */
  function solveProduct(a, b, c, d) {
    var roots = [];
    if (a !== 0) roots.push(-b / a);
    if (c !== 0) {
      var r = -d / c;
      var dup = roots.some(function (v) { return Math.abs(v - r) < 1e-9; });
      if (!dup) roots.push(r);
    }
    roots.sort(function (u, v) { return u - v; });
    return roots.map(function (v) { return Math.abs(v) < 1e-9 ? 0 : Math.round(v * 1e6) / 1e6; });
  }

  /** Pure function: check if x satisfies domain x != forbidden values (default [2, -2]). */
  function isValid(x, forbidden) {
    var bad = Array.isArray(forbidden) ? forbidden : [2, -2];
    var num = Number(x);
    if (!isFinite(num)) return false;
    return bad.every(function (f) { return Math.abs(num - f) > 1e-9; });
  }

  /** Evaluate the widget's rational equation:
   *   x / (x - 2) + 2 / (x + 2) = (2x + 4) / (x^2 - 4)
   * ĐKXĐ: x != 2, x != -2.
   * After clearing denominators: x(x + 2) + 2(x - 2) = 2x + 4 => (x + 4)(x - 2) = 0.
   * Valid root: x = -4 (VT = VP = -1/3). Extraneous root: x = 2 (denom = 0). */
  function evalEq(x) {
    var valid = isValid(x, [2, -2]);
    if (!valid) {
      return {
        x: x,
        valid: false,
        denomZero: x === 2 ? 'x − 2 = 0' : 'x + 2 = 0',
        lhs: null,
        rhs: null,
        satisfies: false
      };
    }
    var lhs = x / (x - 2) + 2 / (x + 2);
    var rhs = (2 * x + 4) / (x * x - 4);
    var satisfies = Math.abs(lhs - rhs) < 1e-9;
    return {
      x: x,
      valid: true,
      denomZero: null,
      lhs: r2(lhs),
      rhs: r2(rhs),
      satisfies: satisfies
    };
  }

  var CANDIDATES = [-4, -2, 0, 2, 4];

  function tasksDone(state) {
    var s = state || {};
    var tested = Array.isArray(s.tested) ? s.tested : [];
    return {
      sawZeroDenom: tested.indexOf(2) >= 0 || tested.indexOf(-2) >= 0,
      foundRoot: tested.indexOf(-4) >= 0
    };
  }

  function biText(x, y, vi, en, o) {
    o = o || {};
    var sz = o.size || 17;
    var enSz = Math.max(15, Math.round(sz * 0.88));
    var anc = o.anchor || 'middle';
    var fill = o.fill || INK;
    var w = o.weight || 700;
    if (!en || en === vi) {
      return '<text x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r2(x) + '" y="' + r2(y + Math.round(sz * 1.05)) + '" text-anchor="' + anc + '" font-size="' + enSz + '" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text>' +
      '</g>';
  }

  function renderSvg(currentX) {
    var res = evalEq(currentX);
    var badgeCol = !res.valid ? RED : (res.satisfies ? GREEN : ORANGE);
    var statusVi = !res.valid ? ('Mẫu = 0 (' + res.denomZero + ') → Loại') :
      (res.satisfies ? 'Thỏa mãn ĐKXĐ & VT = VP → Nghiệm' : 'Thỏa ĐKXĐ nhưng VT ≠ VP');
    var statusEn = !res.valid ? ('Denom = 0 (' + res.denomZero + ') → Reject') :
      (res.satisfies ? 'Valid domain & LHS = RHS → Root' : 'Valid domain, LHS ≠ RHS');

    var s = '<svg viewBox="0 0 360 222" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect width="360" height="222" rx="14" fill="' + PAPER + '"/>';
    s += '<text x="180" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="' + INK + '">x/(x−2) + 2/(x+2) = (2x+4)/(x²−4)</text>';
    s += biText(180, 52, 'Thử x = ' + currentX + ' (ĐKXĐ: x ≠ 2, x ≠ −2)', 'Test x = ' + currentX + ' (x ≠ 2, x ≠ −2)', { size: 16, fill: BLUE });

    s += '<rect x="18" y="92" width="152" height="64" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += biText(94, 112, 'Vế trái (VT)', 'Left side', { size: 15, fill: MUTED });
    s += (res.valid
      ? '<text x="94" y="148" text-anchor="middle" font-size="18" font-weight="800" fill="' + INK + '">' + res.lhs + '</text>'
      : biText(94, 144, '÷ 0', '÷ 0', { size: 18, fill: RED }));

    s += '<rect x="190" y="92" width="152" height="64" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += biText(266, 112, 'Vế phải (VP)', 'Right side', { size: 15, fill: MUTED });
    s += (res.valid
      ? '<text x="266" y="148" text-anchor="middle" font-size="18" font-weight="800" fill="' + INK + '">' + res.rhs + '</text>'
      : biText(266, 144, '÷ 0', '÷ 0', { size: 18, fill: RED }));

    s += '<rect x="18" y="164" width="324" height="46" rx="10" fill="#ffffff" stroke="' + badgeCol + '" stroke-width="2.5"/>';
    s += biText(180, 184, statusVi, statusEn, { size: 15, fill: badgeCol });
    s += '</svg>';
    return s;
  }

  var model = {
    CANDIDATES: CANDIDATES,
    solveProduct: solveProduct,
    isValid: isValid,
    evalEq: evalEq,
    tasksDone: tasksDone,
    renderSvg: renderSvg
  };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('m9-reducible-eq-rc',
      '.m9rc-wrap{display:flex;flex-direction:column;gap:.55rem}' +
      '.m9rc-svg svg{display:block;width:100%;max-width:380px}'
    );

    var state = { x: 0, tested: [] };
    var wrap = h('div.m9rc-wrap');
    var svgHost = h('div.m9rc-svg', { 'data-role': 'panel' });
    var btns = h('div.wk-seg');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function say(t) { ui.clear(msg).appendChild(bi(t)); }

    function pick(val) {
      state.x = val;
      if (state.tested.indexOf(val) < 0) state.tested.push(val);
      var res = evalEq(val);
      var done = tasksDone(state);
      if (done.sawZeroDenom && ctx && ctx.done) ctx.done('find-bad');
      if (done.foundRoot && ctx && ctx.done) ctx.done('find-root');
      draw();
      if (!res.valid) {
        say({
          vi: 'Với x = ' + val + ', mẫu thức bằng 0 (' + res.denomZero + ') nên phương trình vô nghĩa — phải loại dù khi khử mẫu ra x = 2!',
          en: 'At x = ' + val + ', a denominator is 0 (' + res.denomZero + '), so it is undefined — reject even if clearing denominators gave x = 2!'
        });
      } else if (res.satisfies) {
        say({
          vi: 'Với x = ' + val + ', thỏa mãn ĐKXĐ và VT = VP = ' + res.lhs + '. Đây là nghiệm duy nhất của phương trình!',
          en: 'At x = ' + val + ', domain holds and LHS = RHS = ' + res.lhs + '. This is the unique root!'
        });
      } else {
        say({
          vi: 'Với x = ' + val + ', thỏa mãn ĐKXĐ nhưng VT = ' + res.lhs + ' ≠ VP = ' + res.rhs + ', nên không phải nghiệm.',
          en: 'At x = ' + val + ', domain holds but LHS = ' + res.lhs + ' ≠ RHS = ' + res.rhs + ', so it is not a root.'
        });
      }
    }

    function draw() {
      svgHost.innerHTML = renderSvg(state.x);
      ui.clear(btns);
      CANDIDATES.forEach(function (v) {
        btns.appendChild(h('button', {
          type: 'button',
          'data-role': 'x-' + v,
          'aria-pressed': String(state.x === v),
          onclick: function () { pick(v); }
        }, 'x = ' + v));
      });
    }

    wrap.appendChild(h('div.wk-label', null, bi({
      vi: 'Chọn lần lượt các giá trị x để kiểm tra ĐKXĐ và hai vế:',
      en: 'Pick values of x to test the domain and both sides:'
    })));
    wrap.appendChild(svgHost);
    wrap.appendChild(btns);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    say({
      vi: 'Thử các nút x = −4, −2, 0, 2, 4 xem giá trị nào làm mẫu bằng 0 và giá trị nào là nghiệm thật.',
      en: 'Try x = −4, −2, 0, 2, 4 to see which value makes a denominator 0 and which is the true root.'
    });
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = model;
  KL.registerWidget('m9-reducible-eq/root-check', mount);
})(typeof window !== 'undefined' ? window : globalThis);
