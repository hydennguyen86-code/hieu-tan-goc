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

  /* Same atom colours as the other grade 8 chemistry lessons: H white with a dark outline, O red; Al light grey, Fe orange-brown */
  var ATOM_STYLE = {
    H:  { fill: '#f8fafc', stroke: '#475569', r: 6.5 },
    O:  { fill: '#fecaca', stroke: '#dc2626', r: 8 },
    Al: { fill: '#e2e8f0', stroke: '#64748b', r: 8 },
    Fe: { fill: '#fdba74', stroke: '#9a3412', r: 8 }
  };
  var AMU = { H: 1, O: 16, Al: 27, Fe: 56 };
  var MAX_COEFF = 6;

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

  /** Mass of one side in amu from its atom counts: the balance compares masses, not numbers of atoms. */
  function massOf(counts) {
    return Object.keys(counts).reduce(function (sum, sym) { return sum + AMU[sym] * counts[sym]; }, 0);
  }

  /** Largest number that divides all the coefficients. */
  function commonFactor(coeffs) {
    return coeffs.reduce(function gcd(a, b) { return b ? gcd(b, a % b) : a; });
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
    var reported = {};

    var board = svg.create(400, 290, {
      alt: {
        vi: 'Phương trình đang chỉnh, số nguyên tử từng nguyên tố ở hai vế và một cái cân nghiêng về vế nặng hơn',
        en: 'The equation being adjusted, the atoms of each element on both sides, and a balance that tips towards the heavier side'
      }
    });
    var eqSeg = h('div.wk-seg', { role: 'group', 'data-role': 'equation' });
    var eqBtns = {};
    var coeffBar = h('div.wk-controls');
    var terms = [];   // the - / + buttons and the label of each formula, made once for each equation
    var readout = h('p.wk-readout', { 'aria-live': 'polite' });
    var note = h('p.wk-msg', { 'aria-live': 'polite' });

    function markDone(id) {
      if (!reported[id]) {
        reported[id] = true;
        ctx.done(id);
      }
    }

    function checkTasks() {
      var done = tasksDone(state);
      Object.keys(done).forEach(function (id) { if (done[id]) markDone(id); });
    }

    function fmtCoeff(c) { return c === 1 ? '' : String(c); }

    function updateEqButtons() {
      EQUATIONS.forEach(function (eq) {
        if (eqBtns[eq.id]) {
          eqBtns[eq.id].setAttribute('aria-pressed', eq.id === state.eqId ? 'true' : 'false');
        }
      });
    }

    /** Two short rows of balls. More than 8: seven balls and "…"; the number beside them is always the full count. */
    function drawAtomCluster(sym, n, x0, y0) {
      var st = ATOM_STYLE[sym], show = n > 8 ? 7 : n;
      for (var i = 0; i < show; i++) {
        board.appendChild(el('circle', { class: 'atom-' + sym, cx: x0 + (i % 4) * 18, cy: y0 + Math.floor(i / 4) * 18, r: st.r, fill: st.fill, stroke: st.stroke, 'stroke-width': 1.8 }));
      }
      if (n > 8) board.appendChild(el('text', { x: x0 + 3 * 18, y: y0 + 26, 'text-anchor': 'middle', fill: '#334155', 'font-size': 21, 'font-weight': 800 }, ['…']));
    }

    function setCoeff(i, step) {
      var next = state.coeffs[i] + step;
      if (next < 1 || next > MAX_COEFF) return;
      state.coeffs[i] = next;
      draw(true);
    }

    function buildControls() {
      var eq = getEq(state.eqId);
      KL.ui.clear(coeffBar);
      terms = eq.left.concat(eq.right).map(function (term, i) {
        var label = h('span.wk-label');
        var minus = h('button.wk-btn', { type: 'button', 'data-term': term.f, 'data-op': 'minus', 'aria-label': 'Giảm hệ số ' + term.f + ' / Decrease the coefficient of ' + term.f, onclick: function () { setCoeff(i, -1); } }, ['−']);
        var plus = h('button.wk-btn', { type: 'button', 'data-term': term.f, 'data-op': 'plus', 'aria-label': 'Tăng hệ số ' + term.f + ' / Increase the coefficient of ' + term.f, onclick: function () { setCoeff(i, 1); } }, ['+']);
        /* one group for each formula, so its two buttons never end up on different lines */
        coeffBar.appendChild(h('span', { style: 'display:inline-flex;align-items:center;gap:.4rem' }, [label, minus, plus]));
        return { f: term.f, label: label, minus: minus, plus: plus };
      });
    }

    function draw(fromUser) {
      var eq = getEq(state.eqId);
      var bal = isBalanced(state.eqId, state.coeffs);
      if (fromUser && bal) {
        state.solved[state.eqId] = true;
        checkTasks();
      }
      var L = count(eq.left, state.coeffs.slice(0, eq.left.length));
      var R = count(eq.right, state.coeffs.slice(eq.left.length));

      var eqStr = fmtCoeff(state.coeffs[0]) + eq.left[0].f + ' + ' + fmtCoeff(state.coeffs[1]) + eq.left[1].f +
        (bal ? ' → ' : ' ⇢ ') + fmtCoeff(state.coeffs[2]) + eq.right[0].f;

      /* The heavier side goes down */
      var mL = massOf(L), mR = massOf(R);
      var tilt = mL > mR ? -7 : (mL < mR ? 7 : 0);

      KL.ui.clear(board);
      board.appendChild(el('rect', { width: 400, height: 290, rx: 14, fill: '#f8fafc' }));

      /* Equation header */
      board.appendChild(el('rect', {
        x: 20, y: 10, width: 360, height: 44, rx: 12,
        fill: bal ? '#dcfce7' : '#fff', stroke: bal ? '#15803d' : '#94a3b8', 'stroke-width': 2.5
      }));
      board.appendChild(el('text', {
        x: 200, y: 40, 'text-anchor': 'middle', fill: bal ? '#15803d' : '#1e293b', 'font-size': 23, 'font-weight': 800
      }, [eqStr]));

      /* Atom count comparison rows with colored atom beads */
      eq.elements.forEach(function (sym, idx) {
        var y = 62 + idx * 54;
        var lVal = L[sym] || 0, rVal = R[sym] || 0;
        var eqOk = lVal === rVal;
        board.appendChild(el('rect', { x: 10, y: y, width: 168, height: 48, rx: 8, fill: '#eff6ff', stroke: '#3b82f6', 'stroke-width': 1.5 }));
        drawAtomCluster(sym, lVal, 25, y + 15);
        board.appendChild(el('text', { x: 136, y: y + 32, 'text-anchor': 'middle', fill: '#1d4ed8', 'font-size': 21, 'font-weight': 800 }, [sym + ': ' + lVal]));

        board.appendChild(el('text', { x: 200, y: y + 33, 'text-anchor': 'middle', fill: eqOk ? '#15803d' : '#dc2626', 'font-size': 24, 'font-weight': 800 }, [eqOk ? '=' : '≠']));

        board.appendChild(el('rect', { x: 222, y: y, width: 168, height: 48, rx: 8, fill: '#fff7ed', stroke: '#f97316', 'stroke-width': 1.5 }));
        drawAtomCluster(sym, rVal, 237, y + 15);
        board.appendChild(el('text', { x: 348, y: y + 32, 'text-anchor': 'middle', fill: '#c2410c', 'font-size': 21, 'font-weight': 800 }, [sym + ': ' + rVal]));
      });

      /* Balance with two pans: the beam turns around the top of the stand */
      board.appendChild(el('polygon', { points: '190,226 210,226 200,204', fill: '#64748b' }));
      board.appendChild(el('rect', { x: 170, y: 226, width: 60, height: 7, rx: 3, fill: '#475569' }));
      board.appendChild(el('line', {
        class: 'beam', x1: 80, y1: 204 - tilt, x2: 320, y2: 204 + tilt,
        stroke: bal ? '#15803d' : '#b45309', 'stroke-width': 4, 'stroke-linecap': 'round'
      }));
      [[80, 204 - tilt, '#3b82f6'], [320, 204 + tilt, '#f97316']].forEach(function (p) {
        board.appendChild(el('path', { class: 'pan', d: 'M' + (p[0] - 46) + ',' + (p[1] - 10) + ' Q' + p[0] + ',' + (p[1] + 14) + ' ' + (p[0] + 46) + ',' + (p[1] - 10) + ' Z', fill: '#e2e8f0', stroke: p[2], 'stroke-width': 2 }));
      });
      board.appendChild(el('circle', { cx: 200, cy: 204, r: 4, fill: '#1e293b' }));

      board.appendChild(svg.biText(200, 256,
        bal ? { vi: 'Hai vế đã cân bằng!', en: 'Balanced on both sides!' } : (tilt < 0 ? { vi: 'Khối lượng vế trái lớn hơn', en: 'The left side has more mass' } : { vi: 'Khối lượng vế phải lớn hơn', en: 'The right side has more mass' }),
        { size: 23, weight: 800, fill: bal ? '#15803d' : '#b45309' }
      ));

      /* Coefficient controls: only the numbers change, the buttons stay */
      terms.forEach(function (t, i) {
        t.label.textContent = t.f + ': ' + state.coeffs[i];
        t.minus.setAttribute('aria-disabled', state.coeffs[i] <= 1 ? 'true' : 'false');
        t.plus.setAttribute('aria-disabled', state.coeffs[i] >= MAX_COEFF ? 'true' : 'false');
      });

      updateEqButtons();

      var k = commonFactor(state.coeffs);
      KL.ui.clear(readout);
      readout.appendChild(bi(!bal ? {
        vi: 'Số nguyên tử hai vế chưa bằng nhau. Hãy tăng hoặc giảm hệ số trước mỗi công thức.',
        en: 'The atom counts do not match yet. Adjust the coefficients in front of each formula.'
      } : k > 1 ? {
        vi: 'Hai vế đã bằng nhau. Con chia các hệ số cho ' + k + ' để được phương trình gọn nhất.',
        en: 'Both sides match. Divide the coefficients by ' + k + ' to get the simplest equation.'
      } : {
        vi: 'Chuẩn xác! Phương trình cân bằng: ' + eqStr + ' (tỉ lệ mol ' + state.coeffs.join(' : ') + ').',
        en: 'Balanced! Equation: ' + eqStr + ' (mole ratio ' + state.coeffs.join(' : ') + ').'
      }));

      KL.ui.clear(note);
      note.appendChild(bi({
        vi: 'Quy tắc vàng: chỉ thay đổi hệ số đứng trước, tuyệt đối không sửa chỉ số nhỏ trong công thức.',
        en: 'Golden rule: only change coefficients in front, never edit subscripts inside a formula.'
      }));
    }

    EQUATIONS.forEach(function (eq) {
      var btn = h('button.wk-btn', {
        type: 'button',
        'data-value': eq.id,
        'aria-pressed': eq.id === state.eqId ? 'true' : 'false',
        onclick: function () {
          if (state.eqId === eq.id) return;
          state.eqId = eq.id;
          state.coeffs = [1, 1, 1];
          buildControls();
          draw(false);
        }
      }, [bi(eq.title)]);
      eqBtns[eq.id] = btn;
      eqSeg.appendChild(btn);
    });

    host.appendChild(board);
    host.appendChild(eqSeg);
    host.appendChild(coeffBar);
    host.appendChild(readout);
    host.appendChild(note);
    buildControls();
    draw(false);
  }

  balanceEq.model = {
    EQUATIONS: EQUATIONS,
    count: count,
    massOf: massOf,
    commonFactor: commonFactor,
    isBalanced: isBalanced,
    massAfter: massAfter,
    tasksDone: tasksDone
  };

  KL.registerWidget('c8-conservation/balance-eq', balanceEq);
})(typeof window === 'undefined' ? globalThis : window);
