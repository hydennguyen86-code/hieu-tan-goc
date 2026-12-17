/* Widget: m6-fraction-ops/fraction-bar — Interactive fraction addition bar & two-problem explorer. */
(function (root) {
  'use strict';

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b !== 0) { var t = a % b; a = b; b = t; }
    return a || 1;
  }

  function norm(n, d) {
    if (d === 0) throw new Error('Zero denominator');
    if (d < 0) { n = -n; d = -d; }
    var g = gcd(n, d);
    return { n: n / g, d: d / g };
  }

  function add(a, b) {
    return norm(a.n * b.d + b.n * a.d, a.d * b.d);
  }

  function mul(a, b) {
    return norm(a.n * b.n, a.d * b.d);
  }

  function div(a, b) {
    if (b.n === 0) throw new Error('Division by zero fraction');
    return norm(a.n * b.d, a.d * b.n);
  }

  function fractionOf(frac, n) {
    return (n * frac.n) / frac.d;
  }

  function wholeFrom(frac, part) {
    if (frac.n === 0) throw new Error('Zero fraction');
    return (part * frac.d) / frac.n;
  }

  function tasksDone(state) {
    var done = [];
    if (state.triedSame) done.push('same-denom');
    if (state.triedDiff) done.push('diff-denom');
    if (state.triedTwoProbs) done.push('two-probs');
    return done;
  }

  var model = {
    add: add,
    mul: mul,
    div: div,
    fractionOf: fractionOf,
    wholeFrom: wholeFrom,
    tasksDone: tasksDone
  };

  function fmt(f) {
    return f.d === 1 ? String(f.n) : f.n + '/' + f.d;
  }

  function mount(el, ctx) {
    var st = {
      tab: 'add',
      n1: 1, d1: 3,
      n2: 1, d2: 2,
      totalA: 60, partB: 24, pNum: 2, pDen: 3,
      triedSame: false,
      triedDiff: false,
      triedTwoProbs: false
    };

    function notify() {
      var done = tasksDone(st);
      if (ctx && ctx.done) done.forEach(function (id) { ctx.done(id); });
      if (ctx && ctx.onTasks) ctx.onTasks(done);
    }

    function drawAddSvg() {
      var lcm = (st.d1 * st.d2) / gcd(st.d1, st.d2);
      var aScaled = st.n1 * (lcm / st.d1);
      var bScaled = st.n2 * (lcm / st.d2);
      var sum = add({ n: st.n1, d: st.d1 }, { n: st.n2, d: st.d2 });
      var slots = Math.max(lcm, aScaled + bScaled);
      var barW = 348, x0 = 26;
      var cellW = barW / slots;
      var rects = [];
      for (var i = 0; i < slots; i++) {
        var fill = i < aScaled ? '#93c5fd' : (i < aScaled + bScaled ? '#6ee7b7' : '#f8fafc');
        var stroke = i < aScaled ? '#1d4ed8' : (i < aScaled + bScaled ? '#0f766e' : '#94a3b8');
        rects.push('<rect x="' + (x0 + i * cellW).toFixed(1) + '" y="46" width="' + cellW.toFixed(1) + '" height="54" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.4"/>');
      }
      return '<svg viewBox="0 0 400 160" width="100%" role="img" aria-label="Fraction bar">' +
        '<rect width="400" height="160" rx="12" fill="#f8fafc"/>' +
        '<text x="200" y="32" text-anchor="middle" font-size="20" font-weight="700" fill="#1e293b">' +
          st.n1 + '/' + st.d1 + ' + ' + st.n2 + '/' + st.d2 + ' = ' + aScaled + '/' + lcm + ' + ' + bScaled + '/' + lcm +
        '</text>' +
        rects.join('') +
        '<text x="200" y="138" text-anchor="middle" font-size="22" font-weight="700" fill="#0f766e">= ' +
          (aScaled + bScaled) + '/' + lcm + ' = ' + fmt(sum) +
        '</text>' +
        '</svg>';
    }

    function drawTwoProbsSvg() {
      var val1 = fractionOf({ n: st.pNum, d: st.pDen }, st.totalA);
      var val2 = wholeFrom({ n: st.pNum, d: st.pDen }, st.partB);
      return '<svg viewBox="0 0 400 170" width="100%" role="img" aria-label="Two fraction problems">' +
        '<rect width="400" height="170" rx="12" fill="#f8fafc"/>' +
        '<rect x="16" y="16" width="368" height="62" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>' +
        '<text x="200" y="54" text-anchor="middle" font-size="20" font-weight="700" fill="#1d4ed8">' +
          st.pNum + '/' + st.pDen + ' × ' + st.totalA + ' = ' + Number(val1.toFixed(2)) +
        '</text>' +
        '<rect x="16" y="92" width="368" height="62" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>' +
        '<text x="200" y="130" text-anchor="middle" font-size="20" font-weight="700" fill="#92400e">' +
          st.partB + ' : (' + st.pNum + '/' + st.pDen + ') = ' + Number(val2.toFixed(2)) +
        '</text>' +
        '</svg>';
    }

    function render() {
      var lang = (ctx && ctx.lang) || 'vi';
      var t = function (vi, en) { return lang === 'en' ? en : vi; };
      var html = '<div class="wk-box">' +
        '<div class="wk-controls">' +
          '<button type="button" class="wk-btn" data-tab="add">' + t('Cộng trên thanh', 'Add on bar') + '</button>' +
          '<button type="button" class="wk-btn" data-tab="two">' + t('Hai bài toán', 'Two problems') + '</button>' +
        '</div>';
      if (st.tab === 'add') {
        html += drawAddSvg() +
          '<div class="wk-controls">' +
            '<label class="wk-label">a: <input type="range" min="1" max="' + st.d1 + '" value="' + st.n1 + '" data-k="n1"> / <select data-k="d1">' +
              [2, 3, 4, 6].map(function (d) { return '<option value="' + d + '"' + (d === st.d1 ? ' selected' : '') + '>' + d + '</option>'; }).join('') +
            '</select></label>' +
            '<label class="wk-label">b: <input type="range" min="1" max="' + st.d2 + '" value="' + st.n2 + '" data-k="n2"> / <select data-k="d2">' +
              [2, 3, 4, 6].map(function (d) { return '<option value="' + d + '"' + (d === st.d2 ? ' selected' : '') + '>' + d + '</option>'; }).join('') +
            '</select></label>' +
          '</div>';
      } else {
        html += drawTwoProbsSvg() +
          '<div class="wk-controls">' +
            '<label class="wk-label">' + t('Cả số a', 'Whole a') + ': <input type="range" min="12" max="120" step="12" value="' + st.totalA + '" data-k="totalA"> <span class="wk-value">' + st.totalA + '</span></label>' +
            '<label class="wk-label">' + t('Phần b', 'Part b') + ': <input type="range" min="12" max="60" step="6" value="' + st.partB + '" data-k="partB"> <span class="wk-value">' + st.partB + '</span></label>' +
          '</div>';
      }
      html += '</div>';
      el.innerHTML = html;

      el.querySelectorAll('[data-tab]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          st.tab = btn.getAttribute('data-tab');
          if (st.tab === 'two') st.triedTwoProbs = true;
          notify();
          render();
        });
      });
      el.querySelectorAll('[data-k]').forEach(function (inp) {
        inp.addEventListener('input', function () {
          var k = inp.getAttribute('data-k');
          st[k] = Number(inp.value);
          if (st.n1 > st.d1) st.n1 = st.d1;
          if (st.n2 > st.d2) st.n2 = st.d2;
          if (st.tab === 'add') {
            if (st.d1 === st.d2) st.triedSame = true;
            else st.triedDiff = true;
          } else {
            st.triedTwoProbs = true;
          }
          notify();
          render();
        });
      });
    }

    render();
    return { update: render, destroy: function () {} };
  }
  mount.model = model;

  root.KL.registerWidget('m6-fraction-ops/fraction-bar', mount);
})(typeof window === 'undefined' ? globalThis : window);
