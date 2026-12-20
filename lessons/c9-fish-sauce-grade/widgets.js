/* c9-fish-sauce-grade/blend-grade-lab:
 * Two flasks (40°N and 15°N) pouring into a 1 L blending beaker with a live °N gauge.
 * Task 1: predict volume of 40°N sauce (out of 1 L total) to get 30°N before unlocking slider (Rule 41/60).
 * Task 2: adjust pour slider to reach 25°N (0.4 L of 40°N + 0.6 L of 15°N) and check N conservation.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var HIGH_N = 40;
  var LOW_N = 15;
  var TOTAL_L = 1;
  var TARGET_PREDICT_N = 30;
  var TARGET_SLIDER_N = 25;

  function blendedGrade(volHighL) {
    var vh = Math.max(0, Math.min(TOTAL_L, Number(volHighL)));
    var vl = TOTAL_L - vh;
    return Number(((HIGH_N * vh + LOW_N * vl) / TOTAL_L).toFixed(1));
  }
  function totalNitrogenG(volHighL) {
    return blendedGrade(volHighL);
  }
  function checkPredict(volHighL) {
    return blendedGrade(volHighL) === TARGET_PREDICT_N;
  }
  function fmtVi(n) {
    return String(n).replace('.', ',');
  }

  var model = {
    HIGH_N: HIGH_N,
    LOW_N: LOW_N,
    TOTAL_L: TOTAL_L,
    TARGET_PREDICT_N: TARGET_PREDICT_N,
    TARGET_SLIDER_N: TARGET_SLIDER_N,
    blendedGrade: blendedGrade,
    totalNitrogenG: totalNitrogenG,
    checkPredict: checkPredict
  };

  function addBiText(S, svg, x, y, vi, en, opts) {
    var base = { x: x, y: y, 'text-anchor': 'middle', 'font-size': (opts && opts.size) || 18, 'font-weight': (opts && opts.weight) || 800, fill: (opts && opts.fill) || '#1e293b' };
    svg.appendChild(S.el('text', Object.assign({}, base, { class: 'vi', text: vi })));
    svg.appendChild(S.el('text', Object.assign({}, base, { class: 'en', text: en })));
  }

  function blendGradeLab(host, ctx) {
    var ui = KL.ui, h = ui.h, S = KL.svg;
    var state = { unlocked: false, volHigh: 0.5 };

    var wrap = h('div', { class: 'widget-box' });
    var title = h('div', { class: 'widget-title' }, [
      ui.bi({ vi: 'Phòng pha mẫu: Hai bình 40°N và 15°N rót thành 1 lít (giả sử)', en: 'Blending lab: Pouring 40°N & 15°N into 1 L (assumed)' }, 'span')
    ]);
    var readout = h('div', { class: 'kl-readout', 'aria-live': 'polite' });
    var svgWrap = h('div', { class: 'kl-svg-wrap' });

    var predictNote = h('div', { class: 'widget-note' }, [
      ui.bi({ vi: 'Bước 1 — Dự đoán: Muốn pha đúng 1 L nước mắm 30°N từ loại 40°N và 15°N, cần rót bao nhiêu lít loại 40°N?', en: 'Step 1 — Predict: To blend 1 L of 30°N sauce from 40°N and 15°N, how many liters of 40°N are needed?' }, 'span')
    ]);
    var feedback = h('div', { class: 'widget-note', 'aria-live': 'polite' });

    var choices = [
      { v: 0.4, vi: '0,4 L', en: '0.4 L' },
      { v: 0.5, vi: '0,5 L', en: '0.5 L' },
      { v: 0.6, vi: '0,6 L', en: '0.6 L' }
    ];
    var btnRow = h('div', { class: 'widget-controls' }, choices.map(function (c) {
      return h('button', {
        type: 'button',
        class: 'widget-btn',
        'data-guess': String(c.v),
        'aria-label': c.vi + ' / ' + c.en,
        onclick: function () {
          ui.clear(feedback);
          if (checkPredict(c.v)) {
            state.unlocked = true;
            state.volHigh = c.v;
            slider.disabled = false;
            slider.value = String(c.v);
            feedback.appendChild(ui.bi({
              vi: 'Chính xác! Rót 0,6 L loại 40°N và 0,4 L loại 15°N cho bình pha đúng 30°N (30 g N trong 1 L).',
              en: 'Correct! Pouring 0.6 L of 40°N and 0.4 L of 15°N gives exactly 30°N (30 g N in 1 L).'
            }, 'span'));
            if (ctx && ctx.done) ctx.done('predict-blend');
            render();
          } else {
            feedback.appendChild(ui.bi({
              vi: 'Chưa đúng! Thử lập 40x + 15(1 − x) = 30',
              en: 'Not yet! Try 40x + 15(1 − x) = 30'
            }, 'span'));
          }
        }
      }, [ui.bi({ vi: c.vi, en: c.en }, 'span')]);
    }));

    var sliderLabel = h('label', { class: 'widget-note' }, [
      ui.bi({ vi: 'Bước 2 — Chỉnh lượng rót loại 40°N (L) để đạt đúng 25°N: ', en: 'Step 2 — Adjust 40°N pour (L) to reach 25°N: ' }, 'span')
    ]);
    var slider = h('input', {
      type: 'range',
      min: '0',
      max: '1',
      step: '0.1',
      value: '0.5',
      disabled: true,
      'data-role': 'pour-slider',
      'aria-label': 'Thể tích nước mắm 40 độ đạm (L) / Volume of 40°N sauce (L)',
      oninput: function () {
        if (!state.unlocked) return;
        state.volHigh = Number(slider.value);
        if (blendedGrade(state.volHigh) === TARGET_SLIDER_N) {
          if (ctx && ctx.done) ctx.done('pour-target');
        }
        render();
      }
    });
    slider.disabled = true;
    slider.value = '0.5';
    var sliderRow = h('div', { class: 'widget-controls' }, [sliderLabel, slider]);

    function render() {
      ui.clear(readout);
      ui.clear(svgWrap);
      var svg = S.el('svg', {
        viewBox: '0 0 420 230',
        role: 'group',
        'aria-label': 'Phòng pha mẫu hai bình nước mắm 40 độ đạm và 15 độ đạm / Fish sauce blending lab 40°N and 15°N'
      });
      svg.appendChild(S.el('rect', { x: 0, y: 0, width: 420, height: 230, rx: 12, fill: '#f8fafc' }));

      var vh = state.volHigh;
      var vl = Number((TOTAL_L - vh).toFixed(1));
      var deg = blendedGrade(vh);

      svg.appendChild(S.el('rect', { x: 24, y: 36, width: 96, height: 92, rx: 10, fill: '#ffedd5', stroke: '#c2410c', 'stroke-width': 2.2 }));
      addBiText(S, svg, 72, 66, 'Bình 40°N', '40°N flask', { size: 18, weight: 800, fill: '#c2410c' });
      addBiText(S, svg, 72, 108, state.unlocked ? fmtVi(vh) + ' L' : '? L', state.unlocked ? vh + ' L' : '? L', { size: 18, weight: 800, fill: '#1e293b' });

      svg.appendChild(S.el('rect', { x: 300, y: 36, width: 96, height: 92, rx: 10, fill: '#e0f2fe', stroke: '#0369a1', 'stroke-width': 2.2 }));
      addBiText(S, svg, 348, 66, 'Bình 15°N', '15°N flask', { size: 18, weight: 800, fill: '#0369a1' });
      addBiText(S, svg, 348, 108, state.unlocked ? fmtVi(vl) + ' L' : '? L', state.unlocked ? vl + ' L' : '? L', { size: 18, weight: 800, fill: '#1e293b' });

      svg.appendChild(S.el('path', { d: 'M122 86 L156 124 M147 123 L156 124 L154 115', fill: 'none', stroke: '#c2410c', 'stroke-width': 3, 'stroke-linecap': 'round' }));
      svg.appendChild(S.el('path', { d: 'M298 86 L264 124 M273 123 L264 124 L266 115', fill: 'none', stroke: '#0369a1', 'stroke-width': 3, 'stroke-linecap': 'round' }));

      svg.appendChild(S.el('rect', { x: 152, y: 98, width: 116, height: 96, rx: 12, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 2.6 }));
      addBiText(S, svg, 210, 130, 'Bình pha 1 L', '1 L beaker', { size: 18, weight: 800, fill: '#92400e' });
      var gTextVi = state.unlocked ? fmtVi(deg) + '°N' : '? °N';
      var gTextEn = state.unlocked ? deg + '°N' : '? °N';
      addBiText(S, svg, 210, 170, gTextVi, gTextEn, { size: 22, weight: 800, fill: state.unlocked ? '#15803d' : '#dc2626' });

      addBiText(S, svg, 210, 218, 'Tổng thể tích: 1 L · Bảo toàn gam nitơ', 'Total volume: 1 L · Nitrogen conserved', { size: 18, weight: 700, fill: '#475569' });

      if (!state.unlocked) {
        readout.appendChild(ui.bi({
          vi: 'Hãy dự đoán lượng nước mắm 40°N để pha 1 L đạt 30°N trước khi mở khóa thanh rót!',
          en: 'Predict the 40°N volume needed for 1 L at 30°N before unlocking the pour slider!'
        }, 'span'));
      } else {
        readout.appendChild(ui.bi({
          vi: '40°N: ' + fmtVi(vh) + ' L + 15°N: ' + fmtVi(vl) + ' L → Độ đạm bình pha: ' + fmtVi(deg) + '°N (' + fmtVi(deg) + ' g N / 1 L)',
          en: '40°N: ' + vh + ' L + 15°N: ' + vl + ' L → Blended grade: ' + deg + '°N (' + deg + ' g N / 1 L)'
        }, 'span'));
      }
      svgWrap.appendChild(svg);
    }

    wrap.appendChild(title);
    wrap.appendChild(readout);
    wrap.appendChild(svgWrap);
    wrap.appendChild(predictNote);
    wrap.appendChild(btnRow);
    wrap.appendChild(sliderRow);
    wrap.appendChild(feedback);
    host.appendChild(wrap);
    render();
  }

  blendGradeLab.model = model;
  KL.registerWidget('c9-fish-sauce-grade/blend-grade-lab', blendGradeLab);
})(typeof window !== 'undefined' ? window : globalThis);
