/* p8-bath-mix/widgets.js — Side-view baby bathtub with ladle-pour (+0.5 L / -0.5 L) and vertical thermometer scale.
 * Distinct layout from c9-fish-sauce-grade (Rule 61): trapezoid side-view tub, vertical scale thermometer, ladle step buttons.
 * Task 1 (predict-side): predict which side equilibrium leans when mixing 1 L hot + 10 L cold.
 * Task 2 (toggle-loss): turn on real tub heat loss to see the cooler reading vs ideal.
 * Pure model using exact lesson constants (Rules 21, 44, 61, 73, 74, 76).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var T_COLD = 25;
  var T_HOT = 100;
  var V_COLD_DEFAULT = 10;
  var LADLE_STEP = 0.5;
  var TUB_LOSS_EQ_L = 1.0;

  function mixTemp(vCold, tCold, vHot, tHot, withLoss) {
    var effCold = vCold + (withLoss ? TUB_LOSS_EQ_L : 0);
    var total = effCold + vHot;
    if (total <= 0) return tCold;
    return (effCold * tCold + vHot * tHot) / total;
  }

  function requiredHot(vCold, tCold, tHot, tTarget) {
    return (vCold * (tTarget - tCold)) / (tHot - tTarget);
  }

  function fmtVi(num, digits) {
    return num.toFixed(digits == null ? 1 : digits).replace('.', ',');
  }

  function fmtEn(num, digits) {
    return num.toFixed(digits == null ? 1 : digits);
  }

  var model = {
    T_COLD: T_COLD,
    T_HOT: T_HOT,
    V_COLD_DEFAULT: V_COLD_DEFAULT,
    LADLE_STEP: LADLE_STEP,
    TUB_LOSS_EQ_L: TUB_LOSS_EQ_L,
    mixTemp: mixTemp,
    requiredHot: requiredHot,
    check: function (task, val) {
      if (task === 'predict-side') return val === 'cold';
      if (task === 'toggle-loss') return Boolean(val);
      return false;
    }
  };

  function addBiText(S, svg, x, y, vi, en, opts) {
    var base = {
      x: x,
      y: y,
      'text-anchor': (opts && opts.anchor) || 'middle',
      'font-size': (opts && opts.size) || 19,
      'font-weight': (opts && opts.weight) || 700,
      fill: (opts && opts.fill) || '#173f6b'
    };
    svg.appendChild(S.el('text', Object.assign({}, base, { class: 'vi', text: vi })));
    svg.appendChild(S.el('text', Object.assign({}, base, { class: 'en', text: en })));
  }

  function bathMixerWidget(host, ctx) {
    var ui = KL.ui, S = KL.svg;
    var state = {
      vCold: V_COLD_DEFAULT,
      vHot: 0.5,
      withLoss: false,
      predicted: false
    };

    var readout = ui.h('div', { class: 'kl-readout', 'aria-live': 'polite' });
    var svgWrap = ui.h('div', { class: 'kl-svg-wrap' });
    var controls = ui.h('div', { class: 'kl-controls' });
    var status = ui.h('div', { class: 'kl-status', 'aria-live': 'polite' });

    function predict(side) {
      ui.clear(status);
      if (model.check('predict-side', side)) {
        state.predicted = true;
        status.appendChild(ui.bi({
          vi: 'Đúng hướng rồi! Nước lạnh nhiều gấp 10 lần nên kéo nhiệt độ cân bằng về gần 25 °C. Hãy bấm rót từng ca 0,5 L nước sôi và bật hao phí ra chậu!',
          en: 'Right instinct! Cold water has 10× the volume, pulling equilibrium near 25 °C. Pour 0.5 L ladles of boiling water and toggle tub heat loss!'
        }, 'span'));
        if (ctx && ctx.done) ctx.done('predict-side');
      } else {
        status.appendChild(ui.bi({
          vi: 'Chưa khớp: 10 L nước lạnh nhiều gấp 10 lần 1 L nước nóng, nên nhiệt độ cân bằng không nằm chính giữa hay gần 100 °C đâu. Thử lại nhé!',
          en: 'Not quite: 10 L of cold water is 10× the hot volume, so equilibrium will not sit halfway or near 100 °C. Try again!'
        }, 'span'));
      }
      render();
    }

    function stepHot(delta) {
      state.vHot = Math.max(0, Math.min(5, Math.round((state.vHot + delta) * 10) / 10));
      render();
    }

    function render() {
      var temp = mixTemp(state.vCold, T_COLD, state.vHot, T_HOT, state.withLoss);
      var tempIdeal = mixTemp(state.vCold, T_COLD, state.vHot, T_HOT, false);

      ui.clear(readout);
      readout.appendChild(ui.bi({
        vi: 'Nước lạnh 25 °C: ' + fmtVi(state.vCold, 0) + ' L · Nước sôi 100 °C: ' + fmtVi(state.vHot, 1) + ' L (' + Math.round(state.vHot / LADLE_STEP) + ' ca) · ' +
          (state.predicted ? ('Nhiệt độ pha: ' + fmtVi(temp, 1) + ' °C' + (state.withLoss ? ' (lý tưởng ' + fmtVi(tempIdeal, 1) + ' °C)' : '')) : 'Dự đoán trước để mở nhiệt kế'),
        en: 'Cold 25 °C: ' + fmtEn(state.vCold, 0) + ' L · Boiling 100 °C: ' + fmtEn(state.vHot, 1) + ' L (' + Math.round(state.vHot / LADLE_STEP) + ' ladles) · ' +
          (state.predicted ? ('Mixed: ' + fmtEn(temp, 1) + ' °C' + (state.withLoss ? ' (ideal ' + fmtEn(tempIdeal, 1) + ' °C)' : '')) : 'Predict first to unlock thermometer')
      }, 'span'));

      ui.clear(svgWrap);
      var svg = S.el('svg', {
        viewBox: '0 0 400 264',
        role: 'img',
        'aria-label': 'Chậu tắm mặt cắt ngang và thước nhiệt kế dọc / Side-view baby tub and vertical thermometer scale'
      });

      svg.appendChild(S.el('rect', { x: 6, y: 6, width: 388, height: 252, rx: 14, fill: '#ffffff', stroke: '#cbd9e8', 'stroke-width': 2 }));

      /* Side-view sloped bathtub silhouette (distinct from vertical tank, Rule 77 viewBox 400) */
      var totalV = state.vCold + state.vHot;
      var frac = Math.min(1, Math.max(0.2, totalV / 15));
      var waterTopY = Math.round(208 - frac * 92);
      var waterColor = !state.predicted ? '#cbd5e1' : (temp < 35 ? '#7cc4fa' : (temp <= 38.5 ? '#68d391' : '#fc8181'));

      var leftX = Math.round(26 + (waterTopY - 98) * 0.22);
      var rightX = Math.round(236 - (waterTopY - 98) * 0.22);
      svg.appendChild(S.el('path', {
        d: 'M ' + leftX + ' ' + waterTopY + ' L ' + rightX + ' ' + waterTopY + ' L 214 210 L 48 210 Z',
        fill: waterColor,
        opacity: '0.85'
      }));
      svg.appendChild(S.el('path', {
        d: 'M 18 96 L 244 96 L 216 212 L 46 212 Z',
        fill: 'none',
        stroke: '#334155',
        'stroke-width': 3.5,
        'stroke-linejoin': 'round'
      }));
      svg.appendChild(S.el('line', { x1: 60, y1: 212, x2: 52, y2: 224, stroke: '#334155', 'stroke-width': 4, 'stroke-linecap': 'round' }));
      svg.appendChild(S.el('line', { x1: 202, y1: 212, x2: 210, y2: 224, stroke: '#334155', 'stroke-width': 4, 'stroke-linecap': 'round' }));

      /* Pouring ladle icon above tub rim */
      svg.appendChild(S.el('rect', { x: 152, y: 54, width: 40, height: 20, rx: 5, fill: '#fee2e2', stroke: '#dc2626', 'stroke-width': 2 }));
      svg.appendChild(S.el('line', { x1: 192, y1: 62, x2: 226, y2: 48, stroke: '#dc2626', 'stroke-width': 3, 'stroke-linecap': 'round' }));
      if (state.vHot > 0) {
        svg.appendChild(S.el('line', { x1: 162, y1: 76, x2: 162, y2: waterTopY, stroke: '#ef4444', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }));
      }

      addBiText(S, svg, 114, 38, 'Chậu: ' + fmtVi(totalV, 1) + ' L', 'Tub: ' + fmtEn(totalV, 1) + ' L', { size: 21, weight: 800, fill: '#173f6b' });
      var stVi = !state.predicted ? 'Đoán trước' : (temp < 35 ? 'Hơi mát' : (temp <= 38.5 ? 'Ấm vừa' : 'Quá nóng!'));
      var stEn = !state.predicted ? 'Predict' : (temp < 35 ? 'Too cool' : (temp <= 38.5 ? 'Warm OK' : 'Too hot!'));
      addBiText(S, svg, 132, 246, stVi, stEn, { size: 21, weight: 700, fill: temp > 38.5 && state.predicted ? '#c53030' : '#1b5e3a' });

      /* Vertical thermometer with explicit tick scale (25, 37, 60, 100 °C) */
      svg.appendChild(S.el('rect', { x: 262, y: 32, width: 20, height: 176, rx: 10, fill: '#edf2f7', stroke: '#4a6b8a', 'stroke-width': 2.5 }));
      var mercH = state.predicted ? Math.max(12, Math.min(166, Math.round(((temp - 20) / 80) * 166))) : 24;
      var mercCol = !state.predicted ? '#94a3b8' : (temp > 38.5 ? '#dc2626' : (temp >= 35 ? '#15803d' : '#2563eb'));
      svg.appendChild(S.el('rect', { x: 266, y: 202 - mercH, width: 12, height: mercH, rx: 6, fill: mercCol }));
      svg.appendChild(S.el('circle', { cx: 272, cy: 210, r: 15, fill: mercCol, stroke: '#4a6b8a', 'stroke-width': 2.5 }));

      [100, 60, 37, 25].forEach(function (val) {
        var ty = Math.round(202 - ((val - 20) / 80) * 166);
        svg.appendChild(S.el('line', { x1: 284, y1: ty, x2: 294, y2: ty, stroke: val === 37 ? '#15803d' : '#64748b', 'stroke-width': val === 37 ? 2.5 : 1.5 }));
        svg.appendChild(S.el('text', { x: 298, y: ty + 7, 'font-size': 21, 'font-weight': val === 37 ? 800 : 600, fill: val === 37 ? '#15803d' : '#475569', text: val + '°' }));
      });

      addBiText(S, svg, 344, 86, state.predicted ? (fmtVi(temp, 1) + '°C') : '? °C', state.predicted ? (fmtEn(temp, 1) + '°C') : '? °C', { size: 22, weight: 800, fill: '#173f6b' });
      svgWrap.appendChild(svg);
    }

    var row1 = ui.h('div', { class: 'kl-row' }, [
      ui.bi({ vi: '1) Đoán trước: Pha 1 L nước 100 °C với 10 L nước 25 °C thì nhiệt độ nghiêng về phía nào? ', en: '1) Predict: Mixing 1 L at 100 °C with 10 L at 25 °C leans toward which side? ' }, 'span')
    ]);
    [
      { val: 'cold', vi: 'Gần 25 °C', en: 'Closer to 25 °C' },
      { val: 'mid', vi: 'Chính giữa (62,5 °C)', en: 'Halfway (62.5 °C)' },
      { val: 'hot', vi: 'Gần 100 °C', en: 'Closer to 100 °C' }
    ].forEach(function (o) {
      row1.appendChild(ui.h('button', {
        type: 'button',
        'data-pred-side': o.val,
        onclick: function () { predict(o.val); }
      }, [ui.bi({ vi: o.vi, en: o.en }, 'span')]));
    });

    var row2 = ui.h('div', { class: 'kl-row' }, [
      ui.bi({ vi: '2) Rót nước sôi 100 °C theo từng ca 0,5 L: ', en: '2) Pour 100 °C water by 0.5 L ladle: ' }, 'span'),
      ui.h('button', {
        type: 'button',
        'data-ladle': 'add',
        onclick: function () { stepHot(LADLE_STEP); }
      }, [ui.bi({ vi: 'Rót thêm 1 ca (+0,5 L)', en: 'Pour +1 ladle (+0.5 L)' }, 'span')]),
      ui.h('button', {
        type: 'button',
        'data-ladle': 'sub',
        onclick: function () { stepHot(-LADLE_STEP); }
      }, [ui.bi({ vi: 'Bớt 1 ca (−0,5 L)', en: 'Remove 1 ladle (−0.5 L)' }, 'span')]),
      ui.h('button', {
        type: 'button',
        'data-ladle': 'reset',
        onclick: function () { state.vHot = 0; render(); }
      }, [ui.bi({ vi: 'Đặt lại 0 L', en: 'Reset 0 L' }, 'span')])
    ]);

    var row3 = ui.h('div', { class: 'kl-row' }, [
      ui.h('button', {
        type: 'button',
        'data-toggle-loss': '1',
        onclick: function () {
          state.withLoss = !state.withLoss;
          if (state.withLoss && ctx && ctx.done) ctx.done('toggle-loss');
          render();
        }
      }, [ui.bi({ vi: 'Bật / Tắt hao phí nhiệt ra chậu (+1,0 L tương đương)', en: 'Toggle real tub heat loss (+1.0 L cold equiv.)' }, 'span')])
    ]);

    controls.appendChild(row1);
    controls.appendChild(row2);
    controls.appendChild(row3);
    host.appendChild(readout);
    host.appendChild(svgWrap);
    host.appendChild(controls);
    host.appendChild(status);
    render();
  }

  bathMixerWidget.model = model;
  KL.registerWidget('p8-bath-mix/bath-mixer', bathMixerWidget);
})(typeof window !== 'undefined' ? window : globalThis);
