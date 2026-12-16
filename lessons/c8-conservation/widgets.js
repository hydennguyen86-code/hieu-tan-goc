/* [Gemini] c8-conservation/balance-eq — Mô phỏng cân bằng phương trình hoá học và đếm nguyên tử hai vế */
(function (root) {
  'use strict';
  var KL = root.KL;

  var EQUATIONS = [
    {
      id: 'h2-o2',
      title: { vi: 'H₂ + O₂ → H₂O', en: 'H₂ + O₂ → H₂O' },
      left: [
        { f: 'H₂', atoms: { H: 2 } },
        { f: 'O₂', atoms: { O: 2 } }
      ],
      right: [
        { f: 'H₂O', atoms: { H: 2, O: 1 } }
      ],
      elements: ['H', 'O']
    },
    {
      id: 'al-o2',
      title: { vi: 'Al + O₂ → Al₂O₃', en: 'Al + O₂ → Al₂O₃' },
      left: [
        { f: 'Al', atoms: { Al: 1 } },
        { f: 'O₂', atoms: { O: 2 } }
      ],
      right: [
        { f: 'Al₂O₃', atoms: { Al: 2, O: 3 } }
      ],
      elements: ['Al', 'O']
    },
    {
      id: 'fe-o2',
      title: { vi: 'Fe + O₂ → Fe₃O₄', en: 'Fe + O₂ → Fe₃O₄' },
      left: [
        { f: 'Fe', atoms: { Fe: 1 } },
        { f: 'O₂', atoms: { O: 2 } }
      ],
      right: [
        { f: 'Fe₃O₄', atoms: { Fe: 3, O: 4 } }
      ],
      elements: ['Fe', 'O']
    }
  ];

  function getEq(id) {
    return EQUATIONS.find(function (e) { return e.id === id; }) || EQUATIONS[0];
  }

  function count(side, coeffs) {
    var totals = {};
    side.forEach(function (term, i) {
      var c = Number(coeffs[i]) || 0;
      Object.keys(term.atoms).forEach(function (el) {
        totals[el] = (totals[el] || 0) + term.atoms[el] * c;
      });
    });
    return totals;
  }

  function isBalanced(eqId, coeffs) {
    var eq = getEq(eqId);
    var totalTerms = eq.left.length + eq.right.length;
    if (!Array.isArray(coeffs) || coeffs.length !== totalTerms) return false;
    for (var i = 0; i < coeffs.length; i++) {
      var v = Number(coeffs[i]);
      if (!Number.isInteger(v) || v < 1) return false;
    }
    var L = count(eq.left, coeffs.slice(0, eq.left.length));
    var R = count(eq.right, coeffs.slice(eq.left.length));
    return eq.elements.every(function (el) { return (L[el] || 0) === (R[el] || 0) && (L[el] || 0) > 0; });
  }

  function massAfter(massesBefore) {
    var sum = 0;
    (massesBefore || []).forEach(function (m) { sum += Number(m) || 0; });
    return Math.round(sum * 100) / 100;
  }

  function tasksDone(state) {
    var out = {};
    if (state.solved && state.solved['h2-o2']) out['t-h2o'] = true;
    if (state.solved && state.solved['al-o2']) out['t-al2o3'] = true;
    if (state.solved && state.solved['fe-o2']) out['t-fe3o4'] = true;
    return out;
  }

  function balanceEq(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    var state = {
      eqId: 'h2-o2',
      coeffs: [1, 1, 1],
      solved: {}
    };

    var board = svg.create(400, 232, {
      alt: {
        vi: 'Bảng cân bằng phương trình hoá học đếm số nguyên tử từng nguyên tố ở hai vế trái và phải',
        en: 'Chemical equation balancer counting atoms of each element on the left and right sides'
      }
    });
    var coeffBar = h('div.wk-controls');
    var readout = h('p.wk-readout', { 'aria-live': 'polite' });
    var note = h('p.wk-msg', { 'aria-live': 'polite' });

    function checkTasks() {
      var done = tasksDone(state);
      Object.keys(done).forEach(function (id) { if (done[id]) ctx.done(id); });
    }

    function fmtCoeff(c) { return c === 1 ? '' : String(c); }

    function draw() {
      var eq = getEq(state.eqId);
      var bal = isBalanced(state.eqId, state.coeffs);
      if (bal) {
        state.solved[state.eqId] = true;
        checkTasks();
      }
      var L = count(eq.left, state.coeffs.slice(0, eq.left.length));
      var R = count(eq.right, state.coeffs.slice(eq.left.length));

      var eqStr = fmtCoeff(state.coeffs[0]) + eq.left[0].f + ' + ' + fmtCoeff(state.coeffs[1]) + eq.left[1].f +
        (bal ? ' → ' : ' ⇢ ') + fmtCoeff(state.coeffs[2]) + eq.right[0].f;

      KL.ui.clear(board);
      board.appendChild(el('rect', { width: 400, height: 232, rx: 14, fill: '#f8fafc' }));
      board.appendChild(el('rect', {
        x: 20, y: 16, width: 360, height: 54, rx: 12,
        fill: bal ? '#dcfce7' : '#fff', stroke: bal ? '#15803d' : '#94a3b8', 'stroke-width': 2.5
      }));
      board.appendChild(el('text', {
        x: 200, y: 51, 'text-anchor': 'middle', fill: bal ? '#15803d' : '#1e293b', 'font-size': 22, 'font-weight': 800
      }, [eqStr]));

      /* Atom count comparison rows */
      eq.elements.forEach(function (sym, idx) {
        var y = 104 + idx * 46;
        var lVal = L[sym] || 0, rVal = R[sym] || 0;
        var eqOk = lVal === rVal;
        board.appendChild(el('rect', { x: 26, y: y - 24, width: 150, height: 34, rx: 8, fill: '#eff6ff', stroke: '#3b82f6', 'stroke-width': 1.5 }));
        board.appendChild(el('text', { x: 101, y: y - 1, 'text-anchor': 'middle', fill: '#1d4ed8', 'font-size': 18, 'font-weight': 700 }, [sym + ': ' + lVal]));
        board.appendChild(el('text', { x: 200, y: y - 1, 'text-anchor': 'middle', fill: eqOk ? '#15803d' : '#dc2626', 'font-size': 22, 'font-weight': 800 }, [eqOk ? '=' : '≠']));
        board.appendChild(el('rect', { x: 224, y: y - 24, width: 150, height: 34, rx: 8, fill: '#fff7ed', stroke: '#f97316', 'stroke-width': 1.5 }));
        board.appendChild(el('text', { x: 299, y: y - 1, 'text-anchor': 'middle', fill: '#c2410c', 'font-size': 18, 'font-weight': 700 }, [sym + ': ' + rVal]));
      });

      board.appendChild(svg.biText(200, 198,
        bal ? { vi: 'Đã cân bằng hai vế!', en: 'Balanced on both sides!' } : { vi: 'Chỉnh hệ số để hai vế bằng nhau', en: 'Adjust coefficients to balance' },
        { size: 18, weight: 800, fill: bal ? '#15803d' : '#b45309' }
      ));

      /* Coefficient controls */
      KL.ui.clear(coeffBar);
      var allTerms = eq.left.concat(eq.right);
      allTerms.forEach(function (term, i) {
        var minus = h('button.wk-btn', {
          type: 'button',
          onclick: function () { if (state.coeffs[i] > 1) { state.coeffs[i]--; draw(); } }
        }, ['−']);
        var plus = h('button.wk-btn', {
          type: 'button',
          onclick: function () { if (state.coeffs[i] < 6) { state.coeffs[i]++; draw(); } }
        }, ['+']);
        coeffBar.appendChild(h('span.wk-label', null, [term.f + ': ' + state.coeffs[i] + ' ']));
        coeffBar.appendChild(minus);
        coeffBar.appendChild(plus);
      });

      KL.ui.clear(readout);
      readout.appendChild(bi(bal ? {
        vi: 'Chuẩn xác! Phương trình cân bằng: ' + eqStr + ' (tỉ lệ mol ' + state.coeffs.join(' : ') + ').',
        en: 'Balanced! Equation: ' + eqStr + ' (mole ratio ' + state.coeffs.join(' : ') + ').'
      } : {
        vi: 'Hiện tại hai vế chưa bằng số nguyên tử — hãy tăng giảm hệ số trước công thức.',
        en: 'Atom counts do not match yet — adjust the coefficients in front of each formula.'
      }));

      KL.ui.clear(note);
      note.appendChild(bi({
        vi: 'Quy tắc vàng: chỉ thay đổi hệ số đứng trước, không bao giờ sửa chỉ số nhỏ trong công thức.',
        en: 'Golden rule: only change coefficients in front, never edit subscripts inside a formula.'
      }));
    }

    var eqBtns = EQUATIONS.map(function (eq) {
      return h('button.wk-btn', {
        type: 'button',
        onclick: function () {
          state.eqId = eq.id;
          state.coeffs = [1, 1, 1];
          draw();
        }
      }, [bi(eq.title)]);
    });

    host.appendChild(board);
    host.appendChild(h('div.wk-controls', null, eqBtns));
    host.appendChild(coeffBar);
    host.appendChild(readout);
    host.appendChild(note);
    draw();
  }

  balanceEq.model = {
    EQUATIONS: EQUATIONS,
    count: count,
    isBalanced: isBalanced,
    massAfter: massAfter,
    tasksDone: tasksDone
  };

  KL.registerWidget('c8-conservation/balance-eq', balanceEq);
})(typeof window === 'undefined' ? globalThis : window);
