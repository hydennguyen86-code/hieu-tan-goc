/* [Gemini] c8-solutions/mix-lab — Mô phỏng pha dung dịch: tính C%, C_M và kiểm tra bão hoà */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* Reference solutes: NaCl (M=58.5, S=36 g/100g water at 20 C), Na2CO3 (M=106, S=21.2 g/100g water at 18 C per SGK p.21) */
  var SOLUTES = [
    { id: 'nacl', formula: 'NaCl', name: { vi: 'Muối ăn (NaCl)', en: 'Table salt (NaCl)' }, M: 58.5, S: 36, color: '#0284c7' },
    { id: 'na2co3', formula: 'Na₂CO₃', name: { vi: 'Sodium carbonate', en: 'Sodium carbonate' }, M: 106, S: 21.2, color: '#7c3aed' }
  ];

  function percent(mct, mdd) {
    var ct = Number(mct), dd = Number(mdd);
    if (!(dd > 0) || ct < 0) return 0;
    return Math.round((ct / dd) * 10000) / 100;
  }

  function molar(n, V) {
    var mol = Number(n), vol = Number(V);
    if (!(vol > 0) || mol < 0) return 0;
    return Math.round((mol / vol) * 1000) / 1000;
  }

  function solubility(mct, mWater) {
    var ct = Number(mct), w = Number(mWater);
    if (!(w > 0) || ct < 0) return 0;
    return Math.round((ct / w) * 10000) / 100;
  }

  function isSaturated(m, water, S) {
    var w = Number(water);
    if (!(w > 0)) return false;
    return (Number(m) / w) * 100 >= Number(S);
  }

  function dissolvedMass(m, water, S) {
    var maxM = (Number(S) * Number(water)) / 100;
    return Math.round(Math.min(Number(m), maxM) * 100) / 100;
  }

  function tasksDone(state) {
    var out = {};
    if (state.testedPercent) out['t-percent'] = true;
    if (state.testedSaturated) out['t-saturated'] = true;
    if (state.testedMolar) out['t-molar'] = true;
    return out;
  }

  function mixLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    var state = {
      mode: 'percent', /* 'percent' | 'molar' */
      soluteId: 'nacl',
      mct: 10,
      water: 90,
      mol: 0.2,
      volL: 0.5,
      testedPercent: false,
      testedSaturated: false,
      testedMolar: false
    };

    var board = svg.create(400, 236, {
      alt: {
        vi: 'Cốc pha dung dịch hiển thị hạt chất tan, tinh thể lắng đáy khi bão hoà và nồng độ C%, C_M',
        en: 'Solution mixing beaker showing dissolved particles, settled crystals when saturated, and C% or molarity'
      }
    });
    var readout = h('p.wk-readout', { 'aria-live': 'polite' });
    var note = h('p.wk-msg', { 'aria-live': 'polite' });

    function getSolute() {
      return SOLUTES.find(function (s) { return s.id === state.soluteId; }) || SOLUTES[0];
    }

    function checkTasks() {
      var done = tasksDone(state);
      Object.keys(done).forEach(function (id) { if (done[id]) ctx.done(id); });
    }

    function draw() {
      var sol = getSolute();
      KL.ui.clear(board);
      board.appendChild(el('rect', { width: 400, height: 236, rx: 14, fill: '#f8fafc' }));

      if (state.mode === 'percent') {
        var sat = isSaturated(state.mct, state.water, sol.S);
        var diss = dissolvedMass(state.mct, state.water, sol.S);
        var excess = Math.round((state.mct - diss) * 100) / 100;
        var mdd = Math.round((diss + state.water) * 100) / 100;
        var cp = percent(diss, mdd);

        /* Beaker on left */
        board.appendChild(el('rect', { x: 30, y: 34, width: 130, height: 150, rx: 10, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 2.5 }));
        var dots = Math.min(12, Math.max(1, Math.round(diss / 4)));
        for (var i = 0; i < dots; i++) {
          var cx = 52 + (i % 4) * 28;
          var cy = 62 + Math.floor(i / 4) * 30;
          board.appendChild(el('circle', { cx: cx, cy: cy, r: 5.5, fill: sol.color }));
        }
        if (excess > 0) {
          for (var j = 0; j < Math.min(5, Math.ceil(excess / 5)); j++) {
            board.appendChild(el('rect', { x: 46 + j * 20, y: 168, width: 12, height: 10, rx: 2, fill: '#f59e0b', stroke: '#b45309', 'stroke-width': 1.5 }));
          }
        }
        board.appendChild(svg.biText(95, 206,
          sat ? { vi: 'Bão hoà!', en: 'Saturated!' } : { vi: 'Chưa bão hoà', en: 'Unsaturated' },
          { size: 18, weight: 800, fill: sat ? '#b91c1c' : '#0369a1' }
        ));

        /* Right readout panel */
        board.appendChild(svg.biText(286, 42, { vi: 'm_dd = ' + mdd + ' g', en: 'm_sol = ' + mdd + ' g' }, { size: 18, weight: 700, fill: '#1e293b' }));
        board.appendChild(svg.biText(286, 98, { vi: 'C% = ' + cp + ' %', en: 'C% = ' + cp + ' %' }, { size: 22, weight: 800, fill: '#0f766e' }));
        board.appendChild(svg.biText(286, 152,
          excess > 0 ? { vi: 'Lắng đáy: ' + excess + ' g', en: 'Undissolved: ' + excess + ' g' } : { vi: 'Độ tan S = ' + sol.S + ' g', en: 'Solubility S = ' + sol.S + ' g' },
          { size: 18, weight: 700, fill: excess > 0 ? '#b45309' : '#475569' }
        ));

        KL.ui.clear(readout);
        readout.appendChild(bi({
          vi: 'Cho ' + state.mct + ' g ' + sol.formula + ' vào ' + state.water + ' g nước → tan ' + diss + ' g, m_dd = ' + mdd + ' g, C% = ' + cp + '%.',
          en: 'Adding ' + state.mct + ' g ' + sol.formula + ' to ' + state.water + ' g water → ' + diss + ' g dissolves, m_sol = ' + mdd + ' g, C% = ' + cp + '%.'
        }));
        KL.ui.clear(note);
        note.appendChild(bi(sat ? {
          vi: 'Đã vượt độ tan S = ' + sol.S + ' g/100 g nước nên phần dư lắng xuống đáy.',
          en: 'Exceeded solubility S = ' + sol.S + ' g/100 g water, so excess solid settles at the bottom.'
        } : {
          vi: 'Hãy tăng khối lượng chất tan lên để xem khi nào dung dịch trở thành bão hoà.',
          en: 'Increase solute mass to see when the solution becomes saturated.'
        }));
      } else {
        var cm = molar(state.mol, state.volL);
        /* Volumetric flask */
        board.appendChild(el('rect', { x: 82, y: 26, width: 26, height: 52, rx: 4, fill: '#fff', stroke: '#0284c7', 'stroke-width': 2.5 }));
        board.appendChild(el('path', { d: 'M82,78 L42,168 Q38,180 52,180 H138 Q152,180 148,168 L108,78 Z', fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 2.5 }));
        board.appendChild(el('line', { x1: 76, y1: 52, x2: 114, y2: 52, stroke: '#dc2626', 'stroke-width': 2.5 }));
        board.appendChild(svg.biText(95, 206, { vi: 'V = ' + state.volL + ' L', en: 'V = ' + state.volL + ' L' }, { size: 18, weight: 700, fill: '#0369a1' }));

        board.appendChild(svg.biText(286, 48, { vi: 'n = ' + state.mol + ' mol', en: 'n = ' + state.mol + ' mol' }, { size: 18, weight: 700, fill: '#1e293b' }));
        board.appendChild(svg.biText(286, 108, { vi: 'C_M = ' + cm + ' M', en: 'C_M = ' + cm + ' M' }, { size: 22, weight: 800, fill: '#7c3aed' }));
        board.appendChild(svg.biText(286, 162, { vi: 'C_M = n / V (lít)', en: 'C_M = n / V (L)' }, { size: 18, weight: 700, fill: '#475569' }));

        KL.ui.clear(readout);
        readout.appendChild(bi({
          vi: 'Hoà tan ' + state.mol + ' mol chất tan thành ' + state.volL + ' L dung dịch → C_M = ' + cm + ' mol/L (M).',
          en: 'Dissolving ' + state.mol + ' mol solute to ' + state.volL + ' L solution → C_M = ' + cm + ' mol/L (M).'
        }));
        KL.ui.clear(note);
        note.appendChild(bi({
          vi: 'Nhớ luôn đổi thể tích dung dịch V sang lít (1 L = 1 000 mL) trước khi tính C_M.',
          en: 'Always convert solution volume V to litres (1 L = 1 000 mL) before computing C_M.'
        }));
      }
    }

    var sliderA = h('input', {
      type: 'range', min: '5', max: '60', step: '5', value: '10',
      'aria-label': 'Solute amount',
      oninput: function () {
        if (state.mode === 'percent') {
          state.mct = Number(sliderA.value);
          state.testedPercent = true;
          if (isSaturated(state.mct, state.water, getSolute().S)) state.testedSaturated = true;
        } else {
          state.mol = Number(sliderA.value) / 10;
          if (state.mol >= 0.4) state.testedMolar = true;
        }
        checkTasks();
        draw();
      }
    });

    function syncSlider() {
      if (state.mode === 'percent') {
        sliderA.min = '5'; sliderA.max = '60'; sliderA.step = '5'; sliderA.value = String(state.mct);
      } else {
        sliderA.min = '1'; sliderA.max = '10'; sliderA.step = '1'; sliderA.value = String(Math.round(state.mol * 10));
      }
    }

    var modeBtns = [
      { id: 'percent', label: { vi: 'Nồng độ C% & Độ tan', en: 'Mass % & Solubility' } },
      { id: 'molar', label: { vi: 'Nồng độ mol C_M', en: 'Molarity C_M' } }
    ].map(function (m) {
      return h('button.wk-btn', {
        type: 'button',
        onclick: function () {
          state.mode = m.id;
          if (m.id === 'molar' && state.mol >= 0.4) state.testedMolar = true;
          syncSlider();
          checkTasks();
          draw();
        }
      }, [bi(m.label)]);
    });

    var solBtns = SOLUTES.map(function (s) {
      return h('button.wk-btn', {
        type: 'button',
        onclick: function () {
          state.soluteId = s.id;
          if (state.mode === 'percent' && isSaturated(state.mct, state.water, s.S)) state.testedSaturated = true;
          checkTasks();
          draw();
        }
      }, [bi(s.name)]);
    });

    host.appendChild(board);
    host.appendChild(h('div.wk-controls', null, modeBtns));
    host.appendChild(h('div.wk-controls', null, solBtns));
    host.appendChild(h('div.wk-controls', null, [sliderA]));
    host.appendChild(readout);
    host.appendChild(note);
    syncSlider();
    draw();
  }

  mixLab.model = {
    SOLUTES: SOLUTES,
    percent: percent,
    molar: molar,
    solubility: solubility,
    isSaturated: isSaturated,
    dissolvedMass: dissolvedMass,
    tasksDone: tasksDone
  };

  KL.registerWidget('c8-solutions/mix-lab', mixLab);
})(typeof window === 'undefined' ? globalThis : window);
