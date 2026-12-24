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
    if (state && state.seenZn) out['t-zn'] = true;
    if (state && state.seenFe) out['t-fe'] = true;
    if (state && state.seenYield) out['t-yield'] = true;
    return out;
  }

  /** Exact amounts (up to 3 decimals) as they are, others rounded to 1 decimal with "≈"; comma in VI, point in EN. */
  function amount(x, unit) {
    var exact = Math.abs(x * 1000 - Math.round(x * 1000)) < 1e-6;
    var s = exact ? String(Math.round(x * 1000) / 1000) : '≈ ' + (Math.round(x * 10) / 10);
    return { vi: s.replace('.', ',') + ' ' + unit, en: s + ' ' + unit };
  }

  /** Keeps a number and its unit on one line. */
  function glue(s) { return s.replace(/([\d≈]) (?=\d|g |g\.|L |L\.|mol)/g, '$1\u00a0'); }

  function stoichCalc(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el, plain = KL.i18n.plain;
    var state = { rxnId: 'zn-hcl', nA: 0.3, H: 100, seenZn: false, seenFe: false, seenYield: false };
    var reported = {};

    var board = svg.create(400, 270, {
      alt: {
        vi: 'Sơ đồ 3 bước tính theo phương trình hoá học: đổi sang mol, nhân tỉ lệ hệ số và tính lượng thực tế theo hiệu suất H%',
        en: 'Three-step stoichiometry calculator: convert to moles, apply mole ratio, and compute actual yield from H%'
      }
    });
    var result = h('span.wk-value');
    var note = h('div.wk-msg');

    function checkTasks() {
      Object.keys(tasksDone(state)).forEach(function (id) {
        if (!reported[id]) { reported[id] = true; ctx.done(id); }
      });
    }

    var rxnBtns = REACTIONS.map(function (r) {
      return h('button.wk-btn', { type: 'button', 'data-value': r.id, onclick: function () { state.rxnId = r.id; draw(); } }, [r.aName + ' → ' + r.bName]);
    });

    /* Tasks are checked on "change" (the slider is let go, or an arrow key is pressed), never while it only passes a value.
     * Amounts go 0.3 to 1.5 mol in steps of 0.3: with H from 50% to 100% no state shows 44.8 g or 4.958 L, the answers of a1 and p4. */
    var molSlider = h('input.wk-range', {
      type: 'range', min: '3', max: '15', step: '3', value: '3', 'aria-label': 'Số mol chất đầu / Moles of reactant',
      oninput: function () { state.nA = Number(molSlider.value) / 10; draw(); },
      onchange: function () {
        if (state.rxnId === 'zn-hcl') state.seenZn = true;
        if (state.rxnId === 'fe2o3-h2') state.seenFe = true;
        checkTasks();
      }
    });
    var yieldSlider = h('input.wk-range', {
      type: 'range', min: '50', max: '100', step: '5', value: '100', 'aria-label': 'Hiệu suất phản ứng (%) / Percent yield',
      oninput: function () { state.H = Number(yieldSlider.value); draw(); },
      onchange: function () {
        if (Number(yieldSlider.value) <= 85) state.seenYield = true;
        checkTasks();
      }
    });

    function box(x, fill, stroke, ink, title, value) {
      board.appendChild(el('rect', { x: x, y: 64, width: 118, height: 98, rx: 10, fill: fill, stroke: stroke, 'stroke-width': 2 }));
      board.appendChild(svg.biText(x + 59, 92, title, { size: 23, weight: 700, fill: ink }));
      board.appendChild(svg.biText(x + 59, 126, value, { size: 23, weight: 800, fill: ink }));
    }

    function draw() {
      var r = getRxn(state.rxnId), unitB = r.bIsGas ? 'L' : 'g';
      var nB = byRatio(state.nA, r.aCoeff, r.bCoeff), theory = fromMol(nB, unitB, r.bM);
      var nText = amount(state.nA, 'mol'), mText = amount(fromMol(state.nA, 'g', r.aM), 'g');
      var tText = amount(theory, unitB), aText = amount(theory * state.H / 100, unitB);

      rxnBtns.forEach(function (btn) { btn.setAttribute('aria-pressed', String(btn.getAttribute('data-value') === state.rxnId)); });
      molSlider.setAttribute('aria-valuetext', plain(nText));
      yieldSlider.setAttribute('aria-valuetext', state.H + '%');

      KL.ui.clear(board);
      board.appendChild(el('rect', { width: 400, height: 270, rx: 14, fill: '#f8fafc' }));
      board.appendChild(el('rect', { x: 10, y: 12, width: 380, height: 40, rx: 10, fill: '#eff6ff', stroke: '#2563eb', 'stroke-width': 2 }));
      board.appendChild(svg.biText(200, 40, r.eq, { size: 21, weight: 800, fill: '#1d4ed8' }));
      box(10, '#ffffff', '#94a3b8', '#334155', '1. ' + r.aName, nText);
      box(141, '#fff7ed', '#ea580c', '#c2410c', '2. ' + r.aCoeff + ' : ' + r.bCoeff, amount(nB, 'mol'));
      box(272, '#dcfce7', '#15803d', '#15803d', '3. ' + r.bName, aText);
      /* theory = the whole grey bar, actual = the coloured part */
      board.appendChild(el('rect', { x: 70, y: 180, width: 260, height: 20, rx: 6, fill: '#e2e8f0' }));
      board.appendChild(el('rect', { x: 70, y: 180, width: 2.6 * state.H, height: 20, rx: 6, fill: state.H < 100 ? '#f59e0b' : '#16a34a' }));
      board.appendChild(svg.biText(200, 230, { vi: 'H = ' + state.H + '% · lí thuyết ' + tText.vi, en: 'H = ' + state.H + '% · theory ' + tText.en }, { size: 23, weight: 700, fill: '#1e293b' }));

      KL.ui.clear(result).appendChild(bi({
        vi: glue('Từ ' + mText.vi + ' ' + r.aName + ' (' + nText.vi + '), lí thuyết thu ' + tText.vi + ' ' + r.bName + '. Với H = ' + state.H + '%, thực tế thu ' + aText.vi + '.'),
        en: glue('From ' + mText.en + ' of ' + r.aName + ' (' + nText.en + '), theory gives ' + tText.en + ' of ' + r.bName + '. At H = ' + state.H + '%, the actual amount is ' + aText.en + '.')
      }));
    }

    note.appendChild(bi({
      vi: 'Chất khí ở điều kiện chuẩn (25 °C, 1 bar): 1 mol chiếm 24,79 L. Chất rắn thì tính ra gam.',
      en: 'For a gas at standard conditions (25 °C, 1 bar), 1 mol takes up 24.79 L. Solids are given in grams.'
    }));
    host.appendChild(board);
    host.appendChild(h('div.wk-seg', { role: 'group', 'data-role': 'reaction', 'aria-label': 'Chọn phản ứng / Choose a reaction' }, rxnBtns));
    host.appendChild(h('div.wk-controls', null, [
      h('div.wk-group', null, [h('span.wk-label', null, [bi({ vi: 'Số mol chất đầu', en: 'Moles of reactant' })]), molSlider]),
      h('div.wk-group', null, [h('span.wk-label', null, [bi({ vi: 'Hiệu suất phản ứng (%)', en: 'Percent yield' })]), yieldSlider])
    ]));
    host.appendChild(h('div.wk-readout', { 'aria-live': 'polite' }, [result]));
    host.appendChild(note);
    draw();
    return { destroy: function () {} };
  }

  stoichCalc.model = {
    V_MOL: V_MOL,
    REACTIONS: REACTIONS,
    toMol: toMol,
    byRatio: byRatio,
    fromMol: fromMol,
    yieldPct: yieldPct,
    actualAmount: actualAmount,
    amount: amount,
    tasksDone: tasksDone
  };

  KL.registerWidget('c8-stoichiometry/stoich-calc', stoichCalc);
})(typeof window === 'undefined' ? globalThis : window);
