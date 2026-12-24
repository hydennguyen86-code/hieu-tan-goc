/* [Gemini] c8-solutions/mix-lab — Mô phỏng pha dung dịch: tính C%, C_M và kiểm tra bão hoà */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* Reference solutes: NaCl (M=58.5, S=36 g/100g water at 20 C), Na2CO3 (M=106, S=21.2 g/100g water at 18 C per SGK p.21).
   * approx: shown as "about" because the value could not be read back from the textbook scan. */
  var SOLUTES = [
    { id: 'nacl', formula: 'NaCl', tempC: 20, name: { vi: 'Muối ăn (NaCl)', en: 'Table salt (NaCl)' }, M: 58.5, S: 36, approx: false, color: '#0284c7' },
    { id: 'na2co3', formula: 'Na₂CO₃', tempC: 18, name: { vi: 'Sodium carbonate', en: 'Sodium carbonate' }, M: 106, S: 21.2, approx: true, color: '#7c3aed' }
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

  /** Numbers as shown: decimal comma in Vietnamese, decimal point in English. */
  function vi(n) { return String(n).replace('.', ','); }

  /** The pupil raised the amount of solute and the water can no longer dissolve it all (changing the substance does not count). */
  function raisedPastS(before, after, water, S) {
    return Number(after) > Number(before) && isSaturated(after, water, S);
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
    /* Start at 8 g in 100 g water (7.41%) and 0.1 mol in 0.4 L (0.25 M) so no state shows a result or a number set of a later question (0.9%, 20%, 1.5 M, 0.8 M, 18 g, 35 g). */
    var state = {
      mode: 'percent',
      soluteId: 'nacl',
      mct: 8,
      water: 100,
      mol: 0.1,
      volL: 0.4,
      testedPercent: false,
      testedSaturated: false,
      testedMolar: false,
      reported: {}
    };

    var board = svg.create(400, 298, {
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
      Object.keys(done).forEach(function (id) {
        if (done[id] && !state.reported[id]) {
          state.reported[id] = true;
          ctx.done(id);
        }
      });
    }

    function put(node) { board.appendChild(node); }
    function pair(x, y, viText, enText, size, fill) {
      put(svg.biText(x, y, { vi: viText, en: enText }, { size: size, weight: 800, fill: fill }));
    }

    function draw() {
      var sol = getSolute();
      KL.ui.clear(board);
      KL.ui.clear(readout);
      KL.ui.clear(note);
      put(el('rect', { width: 400, height: 298, rx: 14, fill: '#f8fafc' }));

      if (state.mode === 'percent') {
        var sat = isSaturated(state.mct, state.water, sol.S);
        var diss = dissolvedMass(state.mct, state.water, sol.S);
        var excess = Math.round((state.mct - diss) * 100) / 100;
        var mdd = Math.round((diss + state.water) * 100) / 100;
        var cp = percent(diss, mdd);
        /* once the dissolved mass comes from an approximate solubility, every number made from it is approximate too */
        var ap = sol.approx && sat;
        /* C% is rounded to 2 decimals: say "≈" unless the rounded value is exact */
        var eq = ap || Math.abs(diss * 100 / mdd - Number(cp)) > 1e-9 ? ' ≈ ' : ' = ', aVi = ap ? 'khoảng ' : '', aEn = ap ? 'about ' : '', sEq = sol.approx ? ' ≈ ' : ' = ';

        /* Glass beaker with liquid surface on left */
        put(el('path', { d: 'M34,54 H156 L150,178 Q150,184 142,184 H48 Q40,184 40,178 Z', fill: sat ? '#bae6fd' : '#e0f2fe' }));
        put(el('path', { d: 'M30,30 L40,178 Q40,184 48,184 H142 Q150,184 150,178 L160,30', fill: 'none', stroke: '#0284c7', 'stroke-width': 3, 'stroke-linejoin': 'round' }));
        put(el('line', { x1: 35, y1: 54, x2: 155, y2: 54, stroke: '#0284c7', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }));
        var dots = Math.min(12, Math.max(1, Math.round(diss / 3.5)));
        for (var i = 0; i < dots; i++) {
          put(el('circle', { class: 'solute', cx: 56 + (i % 4) * 26, cy: 72 + Math.floor(i / 4) * 28, r: 5.5, fill: sol.color }));
        }
        for (var j = 0; j < Math.min(5, Math.ceil(excess / 5)); j++) {
          put(el('rect', { class: 'crystal', x: 48 + j * 18, y: 171, width: 12, height: 10, rx: 2, fill: '#f59e0b', stroke: '#b45309', 'stroke-width': 1.5 }));
        }
        pair(95, 210, sat ? 'Bão hoà' : 'Chưa bão hoà', sat ? 'Saturated' : 'Unsaturated', 23, sat ? '#b91c1c' : '#0369a1');

        /* Right readout panel */
        pair(284, 40, 'Dung dịch:', 'Solution:', 23, '#1e293b');
        pair(284, 92, (ap ? '≈ ' : '') + vi(mdd) + ' g', (ap ? '≈ ' : '') + mdd + ' g', 23, '#1e293b');
        pair(284, 146, 'C%' + eq + vi(cp) + '%', 'C%' + eq + cp + '%', 25, '#0f766e');
        if (excess > 0) pair(284, 202, 'Ở đáy' + (ap ? ' ≈ ' : ': ') + vi(excess) + ' g', 'At the bottom' + (ap ? ' ≈ ' : ': ') + excess + ' g', 23, '#b45309');
        pair(200, 262, 'S (' + sol.tempC + ' °C)' + sEq + vi(sol.S) + ' g/100 g nước', 'S (' + sol.tempC + ' °C)' + sEq + sol.S + ' g/100 g water', 23, '#475569');

        readout.appendChild(bi({
          vi: 'Ở ' + sol.tempC + ' °C, cho ' + state.mct + ' g ' + sol.formula + ' vào ' + state.water + ' g nước: tan ' + aVi + vi(diss) + ' g, dung dịch nặng ' + aVi + vi(mdd) + ' g, C%' + eq + vi(cp) + '%.',
          en: 'At ' + sol.tempC + ' °C, adding ' + state.mct + ' g ' + sol.formula + ' to ' + state.water + ' g water: ' + aEn + diss + ' g dissolves, the solution has a mass of ' + aEn + mdd + ' g, C%' + eq + cp + '%.'
        }));
        note.appendChild(bi(sat ? {
          vi: 'Dung dịch đã bão hoà: phần dư nằm ở đáy, thêm chất tan thì C% không tăng nữa.',
          en: 'The solution is saturated: the extra lies at the bottom, and adding more solute no longer raises C%.'
        } : {
          vi: 'Chất tan đã tan hết. Kéo thanh sang phải để tìm lúc dung dịch bão hoà.',
          en: 'All the solute has dissolved. Drag the slider to the right to find when the solution is saturated.'
        }));
      } else {
        var cm = molar(state.mol, state.volL);
        /* Volumetric flask */
        put(el('rect', { x: 82, y: 26, width: 26, height: 52, rx: 4, fill: '#fff', stroke: '#0284c7', 'stroke-width': 2.5 }));
        put(el('path', { d: 'M82,78 L42,168 Q38,180 52,180 H138 Q152,180 148,168 L108,78 Z', fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 2.5 }));
        put(el('line', { x1: 76, y1: 52, x2: 114, y2: 52, stroke: '#dc2626', 'stroke-width': 2.5 }));
        pair(95, 210, 'V = ' + vi(state.volL) + ' L', 'V = ' + state.volL + ' L', 23, '#0369a1');

        pair(284, 48, 'n = ' + vi(state.mol) + ' mol', 'n = ' + state.mol + ' mol', 23, '#1e293b');
        pair(284, 112, 'Nồng độ mol:', 'Molarity:', 23, '#7c3aed');
        pair(284, 166, vi(cm) + ' M', cm + ' M', 25, '#7c3aed');
        pair(200, 262, 'Nồng độ mol = n / V (lít)', 'Molarity = n / V (litres)', 23, '#475569');

        readout.appendChild(bi({
          vi: 'Hoà tan ' + vi(state.mol) + ' mol chất tan thành ' + vi(state.volL) + ' L dung dịch: C_M = ' + vi(cm) + ' mol/L (M).',
          en: 'Dissolving ' + state.mol + ' mol of solute to make ' + state.volL + ' L of solution: C_M = ' + cm + ' mol/L (M).'
        }));
        note.appendChild(bi({
          vi: 'Luôn đổi thể tích dung dịch V sang lít (1 L = 1 000 mL) trước khi tính C_M.',
          en: 'Always convert solution volume V to litres (1 L = 1,000 mL) before computing C_M.'
        }));
      }
    }

    /* Slider created once and updated in place */
    var sliderLabel = h('span.wk-label', { 'data-role': 'slider-label' });
    var sliderA = h('input', {
      type: 'range', min: '8', max: '48', step: '8', value: '8',
      'data-role': 'slider',
      oninput: function () {
        if (state.mode === 'percent') {
          var before = state.mct;
          state.mct = Number(sliderA.value);
          state.testedPercent = true;
          if (raisedPastS(before, state.mct, state.water, getSolute().S)) state.testedSaturated = true;
        } else {
          state.mol = Number(sliderA.value) / 10;
          if (state.mol >= 0.4) state.testedMolar = true;
        }
        syncSliderLabel();
        checkTasks();
        draw();
      }
    });

    function syncSliderLabel() {
      KL.ui.clear(sliderLabel);
      sliderA.setAttribute('aria-label', state.mode === 'percent' ? 'Khối lượng chất tan (g) / Solute mass (g)' : 'Số mol chất tan (mol) / Moles of solute (mol)');
      if (state.mode === 'percent') {
        sliderLabel.appendChild(bi({ vi: 'Khối lượng chất tan: ' + state.mct + ' g', en: 'Solute mass: ' + state.mct + ' g' }));
      } else {
        sliderLabel.appendChild(bi({ vi: 'Số mol chất tan: ' + vi(state.mol) + ' mol', en: 'Solute moles: ' + state.mol + ' mol' }));
      }
    }

    function syncSlider() {
      if (state.mode === 'percent') {
        sliderA.min = '8'; sliderA.max = '48'; sliderA.step = '8'; sliderA.value = String(state.mct);
        sliderA.setAttribute('min', '8'); sliderA.setAttribute('max', '48'); sliderA.setAttribute('step', '8');
      } else {
        sliderA.min = '1'; sliderA.max = '5'; sliderA.step = '1'; sliderA.value = String(Math.round(state.mol * 10));
        sliderA.setAttribute('min', '1'); sliderA.setAttribute('max', '5'); sliderA.setAttribute('step', '1');
      }
      syncSliderLabel();
    }

    function makeSeg(options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      var btns = options.map(function (o) {
        var b = h('button', {
          type: 'button',
          'data-value': String(o.id),
          'aria-pressed': get() === o.id ? 'true' : 'false',
          onclick: function () {
            set(o.id);
            sync();
          }
        }, [bi(o.label)]);
        box.appendChild(b);
        return b;
      });
      function sync() {
        btns.forEach(function (b) {
          b.setAttribute('aria-pressed', b.getAttribute('data-value') === String(get()) ? 'true' : 'false');
        });
      }
      return box;
    }

    var modeSeg = makeSeg([
      { id: 'percent', label: { vi: 'Nồng độ C% & Độ tan', en: 'Mass % & Solubility' } },
      { id: 'molar', label: { vi: 'Nồng độ mol C_M', en: 'Molarity C_M' } }
    ], function () { return state.mode; }, function (id) {
      state.mode = id;
      solGroup.hidden = id !== 'percent';
      syncSlider();
      draw();
    }, 'mode');

    var solSeg = makeSeg(SOLUTES.map(function (s) {
      return { id: s.id, label: s.name };
    }), function () { return state.soluteId; }, function (id) {
      state.soluteId = id;
      draw();
    }, 'solute');

    var solGroup = h('div.wk-controls', { 'data-role': 'solute-group' }, [solSeg]);

    host.appendChild(board);
    host.appendChild(h('div.wk-controls', null, [modeSeg]));
    host.appendChild(solGroup);
    host.appendChild(h('div.wk-controls', null, [sliderLabel, sliderA]));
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
    raisedPastS: raisedPastS,
    tasksDone: tasksDone
  };

  KL.registerWidget('c8-solutions/mix-lab', mixLab);
})(typeof window === 'undefined' ? globalThis : window);
