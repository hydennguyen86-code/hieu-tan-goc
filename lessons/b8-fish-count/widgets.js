/* b8-fish-count/widgets.js - Interactive mark-recapture pond lab (Lincoln-Petersen).
 * Pure model + accessible SVG (Rules 31, 41, 44, 46, 52, 53, 57, 60, 61, 62).
 * Prediction-first: student casts net (Task 1) to count marked fish (m=8 of n=50),
 * then picks estimated N (Task 2). True pond count (262, distinct from 250 estimate per Rule 62)
 * stays hidden until Task 2 is solved; no formula is leaked before c1 (Rule 52).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var MARKED_M = 40;
  var SAMPLE_N = 50;
  var RECAP_M = 8;
  var TRUE_TOTAL = 262;

  var model = {
    MARKED_M: MARKED_M,
    SAMPLE_N: SAMPLE_N,
    RECAP_M: RECAP_M,
    TRUE_TOTAL: TRUE_TOTAL,
    estimate: function (M, n, m) {
      return Math.round((M * n) / m);
    },
    sampleRatio: function (m, n) {
      return m / n;
    },
    check: function (task, answer) {
      if (task === 'cast-net') return answer === true;
      if (task === 'predict-total') return Number(answer) === model.estimate(MARKED_M, SAMPLE_N, RECAP_M);
      return false;
    }
  };

  /* Deterministic 50 fish positions inside net area (x: 42..318, y: 66..166) */
  var SAMPLE_DOTS = (function () {
    var out = [];
    for (var i = 0; i < SAMPLE_N; i++) {
      var col = i % 10;
      var row = Math.floor(i / 10);
      out.push({
        x: 45 + col * 30,
        y: 70 + row * 22,
        marked: i < RECAP_M
      });
    }
    return out;
  })();

  function pondCaptureWidget(host, ctx) {
    var ui = KL.ui, S = KL.svg;
    var state = { netCast: false, solvedEstimate: false, lastGuess: null };

    var readout = ui.h('div', { class: 'kl-readout' });
    var svgWrap = ui.h('div', { class: 'kl-svg-wrap' });
    var controls = ui.h('div', { class: 'kl-controls' });
    var status = ui.h('div', { class: 'kl-status' });

    function castNet() {
      state.netCast = true;
      if (ctx && ctx.done) ctx.done('cast-net');
      ui.clear(status);
      status.appendChild(ui.bi({
        vi: 'Lưới bắt được 50 con cá, trong đó có 8 con mang dấu cam (đã đánh dấu 40 con ở lần 1). Hãy chọn ước lượng tổng số cá trong ao!',
        en: 'The net caught 50 fish, including 8 with orange tags (40 were marked in Round 1). Now pick your estimate for the whole pond!'
      }, 'span'));
      render();
    }

    function guessTotal(val) {
      state.lastGuess = val;
      if (model.check('predict-total', val)) {
        state.solvedEstimate = true;
        if (ctx && ctx.done) ctx.done('predict-total');
        ui.clear(status);
        status.appendChild(ui.bi({
          vi: 'Ước lượng hợp lí (~250 con)! Số cá thật trong ao là 262 con — sai lệch nhỏ (12 con) là bình thường vì bắt mẫu ngẫu nhiên chỉ cho kết quả xấp xỉ.',
          en: 'Good estimate (~250 fish)! The true pond holds 262 fish—a small 12-fish gap is normal because random sampling gives an approximation.'
        }, 'span'));
      } else {
        /* Rule 41, 52, 60: wrong guess does NOT reveal TRUE_TOTAL or leak formula */
        ui.clear(status);
        status.appendChild(ui.bi({
          vi: 'Chưa hợp lí. Hãy so phần cá mang dấu cam trong mẻ lưới 50 con với 40 con đánh dấu ban đầu rồi chọn lại.',
          en: 'Not quite. Compare the orange-marked share in the 50-fish net with the 40 marked in Round 1, then try again.'
        }, 'span'));
      }
      render();
    }

    function render() {
      ui.clear(readout);
      var sVi = state.netCast ? 'Mẫu lần 2: 8/50 có dấu' : 'Mẫu lần 2: chưa bắt';
      var sEn = state.netCast ? 'Net 2 sample: 8/50 marked' : 'Net 2 sample: not cast';
      var tVi = state.solvedEstimate ? 'Ước lượng ~250 · Số thật: 262 con' : 'Số cá thật trong ao: ?';
      var tEn = state.solvedEstimate ? 'Estimate ~250 · True count: 262 fish' : 'True pond total: ?';
      readout.appendChild(ui.bi({ vi: sVi + ' · ' + tVi, en: sEn + ' · ' + tEn }, 'span'));

      ui.clear(svgWrap);
      var svg = S.el('svg', {
        viewBox: '0 0 360 220',
        role: 'group',
        'aria-label': 'Ao cá tương tác bắt đánh dấu thả bắt lại / Interactive mark-recapture pond'
      });
      svg.appendChild(S.el('rect', { x: 4, y: 4, width: 352, height: 212, rx: 14, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 2.5 }));
      svg.appendChild(S.el('text', { x: 180, y: 28, 'text-anchor': 'middle', class: 'vi', 'font-size': 18, 'font-weight': 800, fill: '#0369a1', text: 'Ao cá trường (lần 1 đánh dấu 40 con)' }));
      svg.appendChild(S.el('text', { x: 180, y: 28, 'text-anchor': 'middle', class: 'en', 'font-size': 18, 'font-weight': 800, fill: '#0369a1', text: 'School pond (40 marked in Round 1)' }));

      if (!state.netCast) {
        svg.appendChild(S.el('rect', { x: 30, y: 52, width: 300, height: 120, rx: 12, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 2, 'stroke-dasharray': '6,4' }));
        svg.appendChild(S.el('text', { x: 180, y: 108, 'text-anchor': 'middle', class: 'vi', 'font-size': 18, 'font-weight': 700, fill: '#1e293b', text: 'Bấm "Thả lưới" để bắt mẫu 50 con' }));
        svg.appendChild(S.el('text', { x: 180, y: 108, 'text-anchor': 'middle', class: 'en', 'font-size': 18, 'font-weight': 700, fill: '#1e293b', text: 'Click "Cast net" to sample 50 fish' }));
      } else {
        svg.appendChild(S.el('rect', { x: 24, y: 48, width: 312, height: 132, rx: 12, fill: '#ffffff', stroke: '#0369a1', 'stroke-width': 2 }));
        SAMPLE_DOTS.forEach(function (d) {
          svg.appendChild(S.el('circle', {
            cx: d.x,
            cy: d.y,
            r: 7,
            fill: d.marked ? '#ea580c' : '#64748b',
            'data-marked': d.marked ? 'true' : 'false'
          }));
        });
      }

      var footVi = state.solvedEstimate ? 'Ước lượng ~250 · Số thật: 262 con!' : 'Tổng số cá trong ao: ? (hãy ước lượng)';
      var footEn = state.solvedEstimate ? 'Estimate ~250 · True count: 262 fish!' : 'Total fish in pond: ? (estimate first)';
      svg.appendChild(S.el('text', { x: 180, y: 204, 'text-anchor': 'middle', class: 'vi', 'font-size': 18, 'font-weight': 800, fill: state.solvedEstimate ? '#15803d' : '#1e293b', text: footVi }));
      svg.appendChild(S.el('text', { x: 180, y: 204, 'text-anchor': 'middle', class: 'en', 'font-size': 18, 'font-weight': 800, fill: state.solvedEstimate ? '#15803d' : '#1e293b', text: footEn }));

      svgWrap.appendChild(svg);
    }

    var rowNet = ui.h('div', { class: 'kl-row' }, [
      ui.h('button', {
        type: 'button',
        'data-action': 'cast-net',
        onclick: castNet
      }, [ui.bi({ vi: 'Thả lưới bắt mẫu (50 con)', en: 'Cast net (50 fish)' }, 'span')])
    ]);

    var rowGuess = ui.h('div', { class: 'kl-row' }, [
      ui.bi({ vi: 'Ước lượng cả ao (N): ', en: 'Estimate pond total (N): ' }, 'span')
    ]);
    [90, 200, 250, 400].forEach(function (n) {
      rowGuess.appendChild(ui.h('button', {
        type: 'button',
        'data-guess': String(n),
        onclick: function () { guessTotal(n); }
      }, [ui.bi({ vi: n + ' con', en: n + ' fish' }, 'span')]));
    });

    controls.appendChild(rowNet);
    controls.appendChild(rowGuess);
    host.appendChild(readout);
    host.appendChild(svgWrap);
    host.appendChild(controls);
    host.appendChild(status);
    render();
  }

  pondCaptureWidget.model = model;
  KL.registerWidget('b8-fish-count/pond-capture-lab', pondCaptureWidget);
})(typeof window !== 'undefined' ? window : globalThis);
