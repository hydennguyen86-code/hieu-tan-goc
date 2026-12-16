/* [Gemini] c8-stoichiometry/stoich-calc — Máy tính 3 bước theo phương trình hoá học và hiệu suất H% (25 °C, 1 bar) */
(function (root) {
  'use strict';
  var KL = root.KL;

  var V_MOL = 24.79; /* SGK KHTN 8 KNTT standard conditions: 25 C, 1 bar */

  var REACTIONS = [
    {
      id: 'zn-hcl',
      eq: 'Zn + 2HCl → ZnCl₂ + H₂',
      aName: 'Zn', aCoeff: 1, aM: 65,
      bName: 'H₂', bCoeff: 1, bM: 2, bIsGas: true
    },
    {
      id: 'fe2o3-h2',
      eq: 'Fe₂O₃ + 3H₂ → 2Fe + 3H₂O',
      aName: 'Fe₂O₃', aCoeff: 1, aM: 160,
      bName: 'Fe', bCoeff: 2, bM: 56, bIsGas: false
    },
    {
      id: 'caco3-heat',
      eq: 'CaCO₃ → CaO + CO₂',
      aName: 'CaCO₃', aCoeff: 1, aM: 100,
      bName: 'CaO', bCoeff: 1, bM: 56, bIsGas: false
    }
  ];

  function getRxn(id) {
    return REACTIONS.find(function (r) { return r.id === id; }) || REACTIONS[0];
  }

  function toMol(q, unit, M) {
    var val = Number(q);
    if (!(val >= 0)) return 0;
    if (unit === 'mol') return Math.round(val * 10000) / 10000;
    if (unit === 'L') return Math.round((val / V_MOL) * 10000) / 10000;
    if (!(M > 0)) return 0;
    return Math.round((val / Number(M)) * 10000) / 10000;
  }

  function byRatio(nA, a, b) {
    if (!(a > 0)) return 0;
    return Math.round((Number(nA) * Number(b) / Number(a)) * 10000) / 10000;
  }

  function fromMol(n, unit, M) {
    var mol = Number(n);
    if (unit === 'L') return Math.round(mol * V_MOL * 1000) / 1000;
    if (unit === 'g') return Math.round(mol * Number(M) * 1000) / 1000;
    return Math.round(mol * 10000) / 10000;
  }

  function yieldPct(actual, theory) {
    var t = Number(theory);
    if (!(t > 0)) return 0;
    return Math.round((Number(actual) / t) * 10000) / 100;
  }

  function actualAmount(theory, H) {
    return Math.round(Number(theory) * (Number(H) / 100) * 1000) / 1000;
  }

  function tasksDone(state) {
    var out = {};
    if (state.seenZn) out['t-zn'] = true;
    if (state.seenFe) out['t-fe'] = true;
    if (state.seenYield) out['t-yield'] = true;
    return out;
  }

  function stoichCalc(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    var state = {
      rxnId: 'zn-hcl',
      nA: 0.1,
      H: 100,
      seenZn: false,
      seenFe: false,
      seenYield: false
    };

    var board = svg.create(400, 238, {
      alt: {
        vi: 'Sơ đồ 3 bước tính theo phương trình hoá học: đổi sang mol, nhân tỉ lệ hệ số và tính lượng thực tế theo hiệu suất H%',
        en: 'Three-step stoichiometry calculator: convert to moles, apply mole ratio, and compute actual yield from H%'
      }
    });
    var readout = h('p.wk-readout', { 'aria-live': 'polite' });
    var note = h('p.wk-msg', { 'aria-live': 'polite' });

    function checkTasks() {
      var done = tasksDone(state);
      Object.keys(done).forEach(function (id) { if (done[id]) ctx.done(id); });
    }

    function draw() {
      var r = getRxn(state.rxnId);
      var mA = fromMol(state.nA, 'g', r.aM);
      var nB = byRatio(state.nA, r.aCoeff, r.bCoeff);
      var unitB = r.bIsGas ? 'L' : 'g';
      var theoryB = fromMol(nB, unitB, r.bM);
      var actualB = actualAmount(theoryB, state.H);

      KL.ui.clear(board);
      board.appendChild(el('rect', { width: 400, height: 238, rx: 14, fill: '#f8fafc' }));

      /* Top equation bar */
      board.appendChild(el('rect', { x: 16, y: 12, width: 368, height: 38, rx: 10, fill: '#eff6ff', stroke: '#2563eb', 'stroke-width': 2 }));
      board.appendChild(el('text', { x: 200, y: 37, 'text-anchor': 'middle', fill: '#1d4ed8', 'font-size': 18, 'font-weight': 800 }, [r.eq]));

      /* 3-step boxes */
      board.appendChild(el('rect', { x: 16, y: 62, width: 114, height: 76, rx: 10, fill: '#fff', stroke: '#94a3b8', 'stroke-width': 2 }));
      board.appendChild(svg.biText(73, 84, { vi: '1. n(' + r.aName + ')', en: '1. n(' + r.aName + ')' }, { size: 18, weight: 700, fill: '#334155' }));
      board.appendChild(el('text', { x: 73, y: 126, 'text-anchor': 'middle', fill: '#0369a1', 'font-size': 18, 'font-weight': 800 }, [state.nA + ' mol']));

      board.appendChild(el('rect', { x: 143, y: 62, width: 114, height: 76, rx: 10, fill: '#fff7ed', stroke: '#ea580c', 'stroke-width': 2 }));
      board.appendChild(svg.biText(200, 84, { vi: '2. Tỉ lệ ' + r.aCoeff + ':' + r.bCoeff, en: '2. Ratio ' + r.aCoeff + ':' + r.bCoeff }, { size: 18, weight: 700, fill: '#c2410c' }));
      board.appendChild(el('text', { x: 200, y: 126, 'text-anchor': 'middle', fill: '#c2410c', 'font-size': 18, 'font-weight': 800 }, [nB + ' mol']));

      board.appendChild(el('rect', { x: 270, y: 62, width: 114, height: 76, rx: 10, fill: '#dcfce7', stroke: '#15803d', 'stroke-width': 2 }));
      board.appendChild(svg.biText(327, 84, { vi: '3. ' + r.bName, en: '3. ' + r.bName }, { size: 18, weight: 700, fill: '#15803d' }));
      board.appendChild(el('text', { x: 327, y: 126, 'text-anchor': 'middle', fill: '#15803d', 'font-size': 18, 'font-weight': 800 }, [actualB + ' ' + unitB]));

      /* Yield comparison bar */
      var barW = Math.round(240 * (state.H / 100));
      board.appendChild(el('rect', { x: 80, y: 156, width: 240, height: 18, rx: 6, fill: '#e2e8f0' }));
      board.appendChild(el('rect', { x: 80, y: 156, width: barW, height: 18, rx: 6, fill: state.H < 100 ? '#f59e0b' : '#16a34a' }));
      board.appendChild(svg.biText(200, 198,
        { vi: 'Hiệu suất H = ' + state.H + '% (lí thuyết: ' + theoryB + ' ' + unitB + ')', en: 'Yield H = ' + state.H + '% (theory: ' + theoryB + ' ' + unitB + ')' },
        { size: 18, weight: 700, fill: '#1e293b' }
      ));

      KL.ui.clear(readout);
      readout.appendChild(bi({
        vi: 'Từ ' + mA + ' g ' + r.aName + ' (' + state.nA + ' mol) → lí thuyết thu ' + theoryB + ' ' + unitB + ' ' + r.bName + '; với H = ' + state.H + '% thu thực tế ' + actualB + ' ' + unitB + '.',
        en: 'From ' + mA + ' g ' + r.aName + ' (' + state.nA + ' mol) → theory ' + theoryB + ' ' + unitB + ' ' + r.bName + '; at H = ' + state.H + '% actual is ' + actualB + ' ' + unitB + '.'
      }));

      KL.ui.clear(note);
      note.appendChild(bi({
        vi: 'Ở điều kiện chuẩn 25 °C, 1 bar: 1 mol khí chiếm đúng 24,79 L.',
        en: 'At standard conditions (25 °C, 1 bar): 1 mol of any gas occupies 24.79 L.'
      }));
    }

    var rxnBtns = REACTIONS.map(function (r) {
      return h('button.wk-btn', {
        type: 'button',
        onclick: function () {
          state.rxnId = r.id;
          if (r.id === 'zn-hcl') state.seenZn = true;
          if (r.id === 'fe2o3-h2') state.seenFe = true;
          checkTasks();
          draw();
        }
      }, [r.aName + ' → ' + r.bName]);
    });

    var yieldSlider = h('input', {
      type: 'range', min: '50', max: '100', step: '5', value: '100',
      'aria-label': 'Reaction yield percent',
      oninput: function () {
        state.H = Number(yieldSlider.value);
        if (state.H <= 85) state.seenYield = true;
        if (state.rxnId === 'zn-hcl') state.seenZn = true;
        checkTasks();
        draw();
      }
    });

    var molSlider = h('input', {
      type: 'range', min: '1', max: '5', step: '1', value: '1',
      'aria-label': 'Reactant tenths of mole',
      oninput: function () {
        state.nA = Number(molSlider.value) / 10;
        if (state.rxnId === 'zn-hcl') state.seenZn = true;
        if (state.rxnId === 'fe2o3-h2') state.seenFe = true;
        checkTasks();
        draw();
      }
    });

    host.appendChild(board);
    host.appendChild(h('div.wk-controls', null, rxnBtns));
    host.appendChild(h('div.wk-controls', null, [
      h('span.wk-label', null, [bi({ vi: 'Số mol: ', en: 'Moles: ' })]), molSlider,
      h('span.wk-label', null, [bi({ vi: ' Hiệu suất H%: ', en: ' Yield H%: ' })]), yieldSlider
    ]));
    host.appendChild(readout);
    host.appendChild(note);
    draw();
  }

  stoichCalc.model = {
    V_MOL: V_MOL,
    REACTIONS: REACTIONS,
    toMol: toMol,
    byRatio: byRatio,
    fromMol: fromMol,
    yieldPct: yieldPct,
    actualAmount: actualAmount,
    tasksDone: tasksDone
  };

  KL.registerWidget('c8-stoichiometry/stoich-calc', stoichCalc);
})(typeof window === 'undefined' ? globalThis : window);
