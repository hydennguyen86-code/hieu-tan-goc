/* p9-pendulum-clock/widgets.js — Interactive simple pendulum & 10-swing stopwatch.
 * Task 1 (predict-angle): predict whether doubling small angle (5° -> 10°) changes period T at fixed L (Rule 60: hint only on wrong guess).
 * Task 2 (tune-length): adjust length L to tune the pendulum to T = 1.60 s (L = 0.64 m — distinct from all practice questions, Rule 74).
 * Rule 75: draw bob at exact 1:1 true swing angle (no 2.5x exaggeration).
 * Pure model using exact lesson constants (Rules 21, 44, 60, 70, 73, 74, 75, 76).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var COEFF = 2;
  var DEFAULT_L = 1.0;
  var DEFAULT_MASS = 100;
  var DEFAULT_ANGLE = 8;
  var TARGET_T = 1.6;
  var TARGET_L = 0.64;

  /* Small-angle approximation on Earth's surface: T = 2 * sqrt(L).
   * Strictly independent of mass m and small angle <= 10 deg (Rules 70, 74, 75). */
  function period(lengthM, massG, angleDeg) {
    void massG;
    void angleDeg;
    return COEFF * Math.sqrt(lengthM);
  }

  function tenSwings(lengthM, massG, angleDeg) {
    return 10 * period(lengthM, massG, angleDeg);
  }

  function lengthFromPeriod(T) {
    var r = T / COEFF;
    return r * r;
  }

  /* Exact 1:1 true-angle bob coordinates (Rule 75 — zero visual exaggeration) */
  function bobPosition(pivotX, pivotY, rodPx, angleDeg) {
    var rad = angleDeg * Math.PI / 180;
    return {
      x: Math.round((pivotX + rodPx * Math.sin(rad)) * 10) / 10,
      y: Math.round((pivotY + rodPx * Math.cos(rad)) * 10) / 10
    };
  }

  function fmtVi(num, digits) {
    return num.toFixed(digits == null ? 2 : digits).replace('.', ',');
  }

  function fmtEn(num, digits) {
    return num.toFixed(digits == null ? 2 : digits);
  }

  var model = {
    COEFF: COEFF,
    DEFAULT_L: DEFAULT_L,
    DEFAULT_MASS: DEFAULT_MASS,
    DEFAULT_ANGLE: DEFAULT_ANGLE,
    TARGET_T: TARGET_T,
    TARGET_L: TARGET_L,
    period: period,
    tenSwings: tenSwings,
    lengthFromPeriod: lengthFromPeriod,
    bobPosition: bobPosition,
    check: function (task, val) {
      if (task === 'predict-angle') return val === 'same';
      if (task === 'tune-length') return Math.abs(period(Number(val), DEFAULT_MASS, DEFAULT_ANGLE) - TARGET_T) < 0.02;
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
      fill: (opts && opts.fill) || '#3b2667'
    };
    svg.appendChild(S.el('text', Object.assign({}, base, { class: 'vi', text: vi })));
    svg.appendChild(S.el('text', Object.assign({}, base, { class: 'en', text: en })));
  }

  function pendulumLabWidget(host, ctx) {
    var ui = KL.ui, S = KL.svg;
    var state = {
      lengthM: DEFAULT_L,
      massG: DEFAULT_MASS,
      angleDeg: DEFAULT_ANGLE,
      predicted: false,
      tuned: false
    };

    var readout = ui.h('div', { class: 'kl-readout', 'aria-live': 'polite' });
    var svgWrap = ui.h('div', { class: 'kl-svg-wrap' });
    var controls = ui.h('div', { class: 'kl-controls' });
    var status = ui.h('div', { class: 'kl-status', 'aria-live': 'polite' });

    function checkTuneDone() {
      if (state.predicted && model.check('tune-length', state.lengthM)) {
        state.tuned = true;
        ui.clear(status);
        status.appendChild(ui.bi({
          vi: 'Chuẩn xác! Ở L = 0,64 m, chu kì đạt đúng T = 2√0,64 = 1,60 s (10 nhịp hết 16,0 s).',
          en: 'Spot on! At L = 0.64 m, the period hits T = 2√0.64 = 1.60 s (10 swings in 16.0 s).'
        }, 'span'));
        if (ctx && ctx.done) ctx.done('tune-length');
      }
    }

    function predict(ans) {
      ui.clear(status);
      if (model.check('predict-angle', ans)) {
        state.predicted = true;
        status.appendChild(ui.bi({
          vi: 'Chính xác! Ở góc nhỏ (≤ 10°), chu kì gần như không đổi khi đổi góc hay khối lượng. Bây giờ hãy kéo thanh L để chỉnh chu kì đạt đúng T = 1,60 s!',
          en: 'Spot on! At small angles (≤ 10°), period stays nearly unchanged with angle or mass. Now slide L to tune the period to T = 1.60 s!'
        }, 'span'));
        if (ctx && ctx.done) ctx.done('predict-angle');
      } else {
        /* Rule 60: hint only — do NOT reveal the answer on wrong guess */
        status.appendChild(ui.bi({
          vi: 'Chưa đúng đâu — gợi ý: khi góc lệch tăng từ 5° lên 10°, quãng đường dài hơn nhưng quả lắc cũng bắt đầu từ vị trí cao hơn nên đi nhanh hơn. Hai yếu tố này bù trừ thế nào? Thử đoán lại nhé!',
          en: 'Not quite — hint: raising the angle from 5° to 10° makes the arc longer, yet the bob also starts higher and moves faster. How might those two effects balance out? Try again!'
        }, 'span'));
      }
      render();
    }

    function render() {
      var T = period(state.lengthM, state.massG, state.angleDeg);
      var T10 = tenSwings(state.lengthM, state.massG, state.angleDeg);

      ui.clear(readout);
      readout.appendChild(ui.bi({
        vi: 'L = ' + fmtVi(state.lengthM, 2) + ' m · m = ' + state.massG + ' g · góc thật θ = ' + state.angleDeg + '° · ' +
          (state.predicted ? ('T = ' + fmtVi(T, 2) + ' s (10 nhịp: ' + fmtVi(T10, 1) + ' s)') : 'Dự đoán trước để mở đồng hồ'),
        en: 'L = ' + fmtEn(state.lengthM, 2) + ' m · m = ' + state.massG + ' g · true angle θ = ' + state.angleDeg + '° · ' +
          (state.predicted ? ('T = ' + fmtEn(T, 2) + ' s (10 swings: ' + fmtEn(T10, 1) + ' s)') : 'Predict first to unlock stopwatch')
      }, 'span'));

      ui.clear(svgWrap);
      var svg = S.el('svg', {
        viewBox: '0 0 400 268',
        role: 'img',
        'aria-label': 'Mô phỏng con lắc đơn góc thật 1:1 và đồng hồ 10 dao động / True-angle 1:1 pendulum and 10-swing stopwatch'
      });

      svg.appendChild(S.el('rect', { x: 6, y: 6, width: 388, height: 256, rx: 14, fill: '#ffffff', stroke: '#d2c8ee', 'stroke-width': 2 }));

      var pivotX = 96;
      var pivotY = 30;
      svg.appendChild(S.el('line', { x1: 46, y1: pivotY, x2: 146, y2: pivotY, stroke: '#4a3b6e', 'stroke-width': 5, 'stroke-linecap': 'round' }));
      svg.appendChild(S.el('line', { x1: pivotX, y1: pivotY, x2: pivotX, y2: 240, stroke: '#c5bdd9', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }));

      var rodPx = 58 + ((state.lengthM - 0.25) / 2.0) * 122;
      var pos = bobPosition(pivotX, pivotY, rodPx, state.angleDeg);
      var bobR = Math.round((11 + ((state.massG - 50) / 250) * 11) * 10) / 10;

      svg.appendChild(S.el('line', { x1: pivotX, y1: pivotY, x2: pos.x, y2: pos.y, stroke: '#3b2667', 'stroke-width': 3, 'data-rod': '1' }));
      svg.appendChild(S.el('circle', { cx: pos.x, cy: pos.y, r: bobR, fill: '#6b46c1', stroke: '#3b2667', 'stroke-width': 2 }));

      svg.appendChild(S.el('rect', { x: 192, y: 22, width: 194, height: 224, rx: 12, fill: '#f6f3fd', stroke: '#b8a7e0', 'stroke-width': 2 }));
      addBiText(S, svg, 289, 56, 'T ≈ 2√L', 'T ≈ 2√L', { size: 21, weight: 800, fill: '#3b2667' });
      addBiText(S, svg, 289, 112, state.predicted ? ('T = ' + fmtVi(T, 2) + ' s') : 'T = ? s', state.predicted ? ('T = ' + fmtEn(T, 2) + ' s') : 'T = ? s', { size: 22, weight: 800, fill: '#553c9a' });
      addBiText(S, svg, 289, 166, state.predicted ? ('10 nhịp: ' + fmtVi(T10, 1) + 's') : '10 nhịp: ?', state.predicted ? ('10×: ' + fmtEn(T10, 1) + ' s') : '10×: ?', { size: 21, weight: 700, fill: '#2b547e' });
      addBiText(S, svg, 289, 218, 'Góc ' + state.angleDeg + '°', 'Angle ' + state.angleDeg + '°', { size: 21, weight: 700, fill: '#2f6b4f' });

      svgWrap.appendChild(svg);
    }

    var row1 = ui.h('div', { class: 'kl-row' }, [
      ui.bi({ vi: '1) Đoán trước: Giữ L = 1,00 m, tăng góc lệch nhỏ từ 5° lên 10° thì chu kì T đổi thế nào? ', en: '1) Predict: Keeping L = 1.00 m, raising small angle from 5° to 10° changes T how? ' }, 'span')
    ]);
    [
      { val: 'double', vi: 'Tăng gấp đôi', en: 'Doubles' },
      { val: 'same', vi: 'Gần như không đổi', en: 'Nearly unchanged' },
      { val: 'half', vi: 'Giảm một nửa', en: 'Cuts in half' }
    ].forEach(function (o) {
      row1.appendChild(ui.h('button', {
        type: 'button',
        'data-pred-angle': o.val,
        onclick: function () { predict(o.val); }
      }, [ui.bi({ vi: o.vi, en: o.en }, 'span')]));
    });

    var sLen = ui.h('input', {
      type: 'range',
      min: 0.16,
      max: 2.2,
      step: 0.12,
      value: state.lengthM,
      'data-role': 'length',
      'aria-label': 'Chiều dài dây L / Pendulum length L',
      oninput: function (e) { state.lengthM = parseFloat(e.target.value); checkTuneDone(); render(); }
    });
    var sMass = ui.h('input', {
      type: 'range',
      min: 50,
      max: 300,
      step: 50,
      value: state.massG,
      'data-role': 'mass',
      'aria-label': 'Khối lượng quả nặng m / Bob mass m',
      oninput: function (e) { state.massG = parseInt(e.target.value, 10); render(); }
    });
    var sAng = ui.h('input', {
      type: 'range',
      min: 4,
      max: 10,
      step: 1,
      value: state.angleDeg,
      'data-role': 'angle',
      'aria-label': 'Góc lệch nhỏ / Small angle',
      oninput: function (e) { state.angleDeg = parseInt(e.target.value, 10); render(); }
    });

    controls.appendChild(row1);
    controls.appendChild(ui.h('div', { class: 'kl-row' }, [ui.bi({ vi: '2) Chiều dài L (0,16–2,2 m · chỉnh để T = 1,60 s): ', en: '2) Length L (0.16–2.2 m · tune for T = 1.60 s): ' }, 'span'), sLen]));
    controls.appendChild(ui.h('div', { class: 'kl-row' }, [ui.bi({ vi: '3) Khối lượng m (50–300 g): ', en: '3) Mass m (50–300 g): ' }, 'span'), sMass]));
    controls.appendChild(ui.h('div', { class: 'kl-row' }, [ui.bi({ vi: '4) Góc lệch nhỏ θ (4°–10°, vẽ đúng góc thật): ', en: '4) Small angle θ (4°–10°, true scale): ' }, 'span'), sAng]));

    host.appendChild(readout);
    host.appendChild(svgWrap);
    host.appendChild(controls);
    host.appendChild(status);
    render();
  }

  pendulumLabWidget.model = model;
  KL.registerWidget('p9-pendulum-clock/pendulum-lab', pendulumLabWidget);
})(typeof window !== 'undefined' ? window : globalThis);
