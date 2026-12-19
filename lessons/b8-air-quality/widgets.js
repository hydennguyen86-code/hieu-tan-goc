/* b8-air-quality/widgets.js - Interactive hourly VN_AQI chart & running-hour picker.
 * Pure model + accessible SVG (Rules 31, 41, 44, 46, 53, 57, 60).
 * Prediction-first: safe band reveals only after pick-run; peak red band & dot color
 * reveal ONLY after pick-peak so Task 1 never leaks Task 2 (Rule 53).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var DATA = [
    { hour: 7, aqi: 165, x: 46 },
    { hour: 10, aqi: 135, x: 100 },
    { hour: 13, aqi: 85, x: 154 },
    { hour: 15, aqi: 70, x: 208 },
    { hour: 18, aqi: 155, x: 262 },
    { hour: 21, aqi: 180, x: 316 }
  ];

  var model = {
    DATA: DATA,
    levelOf: function (aqi) {
      if (aqi <= 50) return { id: 'good', vi: 'Tốt', en: 'Good', color: '#15803d' };
      if (aqi <= 100) return { id: 'mod', vi: 'Trung bình', en: 'Moderate', color: '#ca8a04' };
      if (aqi <= 150) return { id: 'poor', vi: 'Kém', en: 'Poor', color: '#ea580c' };
      if (aqi <= 200) return { id: 'bad', vi: 'Xấu', en: 'Bad', color: '#dc2626' };
      if (aqi <= 300) return { id: 'vbad', vi: 'Rất xấu', en: 'Very bad', color: '#7e22ce' };
      return { id: 'haz', vi: 'Nguy hại', en: 'Hazardous', color: '#881337' };
    },
    bestHour: function () {
      var best = DATA[0];
      DATA.forEach(function (d) { if (d.aqi < best.aqi) best = d; });
      return best.hour;
    },
    peakLevelId: function () {
      var worst = DATA[0];
      DATA.forEach(function (d) { if (d.aqi > worst.aqi) worst = d; });
      return model.levelOf(worst.aqi).id;
    },
    yOf: function (aqi) {
      return Math.round(180 - aqi * 0.65);
    },
    check: function (task, answer) {
      if (task === 'pick-run') return Number(answer) === model.bestHour();
      if (task === 'pick-peak') return answer === model.peakLevelId();
      return false;
    }
  };

  function aqiDayWidget(host, ctx) {
    var ui = KL.ui, S = KL.svg;
    var state = { selectedHour: null, solvedRun: false, solvedPeak: false };

    var readout = ui.h('div', { class: 'kl-readout' });
    var svgWrap = ui.h('div', { class: 'kl-svg-wrap' });
    var controls = ui.h('div', { class: 'kl-controls' });
    var status = ui.h('div', { class: 'kl-status' });

    function bindKey(el, fn) {
      el.addEventListener('click', fn);
      el.addEventListener('keydown', function (ev) {
        if (ev && (ev.key === 'Enter' || ev.key === ' ')) {
          if (ev.preventDefault) ev.preventDefault();
          fn();
        }
      });
    }

    function pickHour(hour) {
      state.selectedHour = hour;
      if (model.check('pick-run', hour)) {
        state.solvedRun = true;
        if (ctx && ctx.done) ctx.done('pick-run');
        ui.clear(status);
        status.appendChild(ui.bi({
          vi: 'Chính xác! 15 giờ có AQI thấp nhất (70 — Trung bình), thích hợp nhất để chạy bộ chiều.',
          en: 'Correct! 15:00 has the lowest AQI (70 — Moderate), best for an afternoon run.'
        }, 'span'));
      } else {
        /* Rule 41 & 60: wrong guess does NOT reveal color bands */
        ui.clear(status);
        status.appendChild(ui.bi({
          vi: 'Chưa phải giờ thấp nhất. Quan sát điểm nằm thấp nhất trên biểu đồ rồi chọn lại.',
          en: 'Not the cleanest hour yet. Look for the lowest point on the chart and try again.'
        }, 'span'));
      }
      render();
    }

    function pickPeak(levelId) {
      if (model.check('pick-peak', levelId)) {
        state.solvedPeak = true;
        if (ctx && ctx.done) ctx.done('pick-peak');
        ui.clear(status);
        status.appendChild(ui.bi({
          vi: 'Chuẩn! AQI = 180 nằm trong khoảng 151–200 nên thuộc mức Đỏ — Xấu (QĐ 1459/QĐ-TCMT).',
          en: 'Spot on! AQI 180 sits in 151–200, which is Red — Bad (Decision 1459/QD-TCMT).'
        }, 'span'));
      } else {
        ui.clear(status);
        status.appendChild(ui.bi({
          vi: 'Chưa đúng. Đỉnh lúc 21 giờ là AQI = 180; hãy đối chiếu lại khoảng giá trị VN_AQI.',
          en: 'Not yet. The 21:00 peak is AQI 180; recheck the VN_AQI bands.'
        }, 'span'));
      }
      render();
    }

    function render() {
      ui.clear(readout);
      var rVi = state.solvedRun ? 'Giờ chạy tốt nhất: 15h' : 'Giờ chạy tốt nhất: ?';
      var rEn = state.solvedRun ? 'Best run hour: 15:00' : 'Best run hour: ?';
      var pVi = state.solvedPeak ? 'Đỉnh 21h: Mức Xấu' : 'Đỉnh 21h: ?';
      var pEn = state.solvedPeak ? '21:00 peak: Bad' : '21:00 peak: ?';
      readout.appendChild(ui.bi({ vi: rVi + ' · ' + pVi, en: rEn + ' · ' + pEn }, 'span'));

      ui.clear(svgWrap);
      var svg = S.el('svg', {
        viewBox: '0 0 360 220',
        role: 'group',
        'aria-label': 'Biểu đồ VN_AQI theo giờ trong ngày / Hourly VN_AQI chart'
      });
      svg.appendChild(S.el('rect', { x: 4, y: 4, width: 352, height: 212, rx: 12, fill: '#f8fafc', stroke: '#1d4ed8', 'stroke-width': 2 }));

      /* Safe band reveals after Task 1; red Bad band reveals ONLY after Task 2 (Rule 53) */
      if (state.solvedPeak) {
        svg.appendChild(S.el('rect', { x: 20, y: model.yOf(200), width: 320, height: model.yOf(150) - model.yOf(200), fill: '#fee2e2', 'data-band': 'bad' }));
        svg.appendChild(S.el('rect', { x: 20, y: model.yOf(150), width: 320, height: model.yOf(100) - model.yOf(150), fill: '#ffedd5', 'data-band': 'poor' }));
      }
      if (state.solvedRun) {
        svg.appendChild(S.el('rect', { x: 20, y: model.yOf(100), width: 320, height: model.yOf(50) - model.yOf(100), fill: '#fef9c3', 'data-band': 'mod' }));
      }

      svg.appendChild(S.el('text', { x: 180, y: 28, 'text-anchor': 'middle', class: 'vi', 'font-size': 18, 'font-weight': 800, fill: '#1e293b', text: 'VN_AQI theo giờ (giả sử)' }));
      svg.appendChild(S.el('text', { x: 180, y: 28, 'text-anchor': 'middle', class: 'en', 'font-size': 18, 'font-weight': 800, fill: '#1e293b', text: 'Hourly VN_AQI (assumed)' }));

      var poly = DATA.map(function (d) { return d.x + ',' + model.yOf(d.aqi); }).join(' ');
      svg.appendChild(S.el('polyline', { fill: 'none', stroke: '#334155', 'stroke-width': 3, points: poly }));

      DATA.forEach(function (d) {
        var y = model.yOf(d.aqi);
        /* Do NOT tint high-AQI points (>100) red/orange before Task 2 is solved (Rule 53) */
        var col = '#475569';
        if (d.aqi <= 100 && state.solvedRun) col = model.levelOf(d.aqi).color;
        if (d.aqi > 100 && state.solvedPeak) col = model.levelOf(d.aqi).color;
        var g = S.el('g', {
          role: 'button',
          tabindex: '0',
          'data-hour': String(d.hour),
          'aria-label': d.hour + ' giờ, AQI ' + d.aqi + ' / ' + d.hour + ':00, AQI ' + d.aqi
        });
        g.appendChild(S.el('rect', { x: d.x - 22, y: 40, width: 44, height: 164, fill: 'rgba(255,255,255,0.01)' }));
        g.appendChild(S.el('circle', { cx: d.x, cy: y, r: state.selectedHour === d.hour ? 9 : 6, fill: col, stroke: '#ffffff', 'stroke-width': 2 }));
        g.appendChild(S.el('text', { x: d.x, y: y - 12, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 700, fill: col, text: String(d.aqi) }));
        g.appendChild(S.el('text', { x: d.x, y: 202, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 700, fill: '#1e293b', text: d.hour + 'h' }));
        bindKey(g, function () { pickHour(d.hour); });
        svg.appendChild(g);
      });

      svgWrap.appendChild(svg);
    }

    var rowPeak = ui.h('div', { class: 'kl-row' }, [
      ui.bi({ vi: 'Mức VN_AQI đỉnh 21h (180): ', en: '21:00 peak (180) level: ' }, 'span')
    ]);
    [
      { id: 'mod', vi: 'Trung bình', en: 'Moderate' },
      { id: 'poor', vi: 'Kém', en: 'Poor' },
      { id: 'bad', vi: 'Xấu', en: 'Bad' }
    ].forEach(function (opt) {
      rowPeak.appendChild(ui.h('button', {
        type: 'button',
        'data-level': opt.id,
        onclick: function () { pickPeak(opt.id); }
      }, [ui.bi({ vi: opt.vi, en: opt.en }, 'span')]));
    });

    controls.appendChild(rowPeak);
    host.appendChild(readout);
    host.appendChild(svgWrap);
    host.appendChild(controls);
    host.appendChild(status);
    render();
  }

  aqiDayWidget.model = model;
  KL.registerWidget('b8-air-quality/aqi-day-lab', aqiDayWidget);
})(typeof window !== 'undefined' ? window : globalThis);
