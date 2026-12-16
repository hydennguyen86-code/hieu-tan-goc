/* Widget for m8-data-charts: pick the right chart type for a dataset and inspect proportional drawings. */
(function (root) {
  'use strict';

  function pieAngles(values) {
    var total = 0;
    for (var i = 0; i < values.length; i++) total += values[i];
    if (total <= 0) return { total: 0, percents: [], angles: [] };
    var percents = values.map(function (v) { return (v / total) * 100; });
    var angles = values.map(function (v) { return (v / total) * 360; });
    return { total: total, percents: percents, angles: angles };
  }

  function bestChart(data) {
    if (!data) return { best: 'bar', reasonVi: '', reasonEn: '' };
    if (data.isTimeSeries) {
      return {
        best: 'line',
        reasonVi: 'Dữ liệu thay đổi theo các mốc thời gian liên tiếp nên biểu đồ đoạn thẳng thể hiện xu hướng tăng giảm rõ nhất.',
        reasonEn: 'Data changes over consecutive time points, so a line chart shows the trend most clearly.'
      };
    }
    if (data.showsShare) {
      return {
        best: 'pie',
        reasonVi: 'Cần thấy tỉ lệ phần trăm từng phần so với tổng 100% nên biểu đồ hình quạt tròn là lựa chọn phù hợp nhất.',
        reasonEn: 'To show each part as a percentage of a 100% whole, a pie chart is the best choice.'
      };
    }
    if (data.seriesCount >= 2) {
      return {
        best: 'double-bar',
        reasonVi: 'Cần so sánh song song hai nhóm trên từng hạng mục rời rạc nên biểu đồ cột kép dễ đối chiếu nhất.',
        reasonEn: 'Comparing two groups side by side across discrete categories works best with a double bar chart.'
      };
    }
    return {
      best: 'bar',
      reasonVi: 'So sánh độ lớn một nhóm theo các hạng mục rời rạc thì biểu đồ cột là rõ ràng nhất.',
      reasonEn: 'Comparing one group across discrete categories is clearest with a bar chart.'
    };
  }

  var DATASETS = {
    share: {
      id: 'share',
      vi: 'Tỉ lệ % chọn CLB lớp 8A (tổng 100%)',
      en: '8A club choices (% of 100%)',
      isTimeSeries: false,
      showsShare: true,
      seriesCount: 1,
      labels: ['Thể thao', 'Nghệ thuật', 'Khoa học', 'Đọc sách'],
      labelsEn: ['Sports', 'Arts', 'Science', 'Reading'],
      values: [40, 25, 20, 15]
    },
    trend: {
      id: 'trend',
      vi: 'Nhiệt độ trung bình 4 tháng (°C)',
      en: 'Average temp over 4 months (°C)',
      isTimeSeries: true,
      showsShare: false,
      seriesCount: 1,
      labels: ['T1', 'T2', 'T3', 'T4'],
      labelsEn: ['Jan', 'Feb', 'Mar', 'Apr'],
      values: [18, 20, 24, 28]
    },
    compare: {
      id: 'compare',
      vi: 'Số sách mượn lớp 8A và 8B (3 tuần)',
      en: 'Books borrowed: 8A vs 8B (3 weeks)',
      isTimeSeries: false,
      showsShare: false,
      seriesCount: 2,
      labels: ['Tuần 1', 'Tuần 2', 'Tuần 3'],
      labelsEn: ['Wk 1', 'Wk 2', 'Wk 3'],
      values: [20, 26, 30],
      values2: [16, 28, 22]
    }
  };

  function evaluateChoice(datasetId, chartType) {
    var ds = DATASETS[datasetId];
    var rec = bestChart(ds);
    var ok = chartType === rec.best;
    return {
      ok: ok,
      best: rec.best,
      feedbackVi: ok
        ? 'Hợp lí! ' + rec.reasonVi
        : 'Chưa tối ưu. ' + rec.reasonVi,
      feedbackEn: ok
        ? 'Good fit! ' + rec.reasonEn
        : 'Not the best fit. ' + rec.reasonEn
    };
  }

  function tasksDone(state) {
    var done = [];
    if (!state) return done;
    if (state.solvedShare) done.push('pick-pie');
    if (state.solvedTrend) done.push('pick-line');
    if (state.solvedCompare) done.push('pick-double');
    return done;
  }

  var model = {
    pieAngles: pieAngles,
    bestChart: bestChart,
    evaluateChoice: evaluateChoice,
    DATASETS: DATASETS,
    tasksDone: tasksDone
  };

  function polar(cx, cy, r, deg) {
    var rad = (deg - 90) * Math.PI / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }

  function drawChartSvg(ds, chartType) {
    var colors = ['#2563eb', '#0f766e', '#d97706', '#dc2626'];
    if (chartType === 'pie') {
      var p = pieAngles(ds.values);
      var cx = 136, cy = 104, r = 74;
      var start = 0, parts = [];
      for (var i = 0; i < p.angles.length; i++) {
        var end = start + p.angles[i];
        var p1 = polar(cx, cy, r, start);
        var p2 = polar(cx, cy, r, end);
        var large = p.angles[i] > 180 ? 1 : 0;
        parts.push('<path d="M' + cx + ',' + cy + ' L' + p1.x.toFixed(1) + ',' + p1.y.toFixed(1) +
          ' A' + r + ',' + r + ' 0 ' + large + ',1 ' + p2.x.toFixed(1) + ',' + p2.y.toFixed(1) +
          ' Z" fill="' + colors[i % colors.length] + '" stroke="#ffffff" stroke-width="2"/>');
        var ly = 54 + i * 32;
        parts.push('<rect x="232" y="' + (ly - 14) + '" width="14" height="14" rx="3" fill="' + colors[i % colors.length] + '"/>');
        parts.push('<text x="254" y="' + ly + '" font-size="18" font-weight="700" fill="#0f172a">' + ds.labels[i] + ' (' + Math.round(p.percents[i]) + '%)</text>');
        start = end;
      }
      return '<svg viewBox="0 0 400 208" style="width:100%;max-width:440px;display:block;margin:8px auto;background:#f8fafc;border-radius:10px;border:1px solid #cbd5e1">' + parts.join('') + '</svg>';
    }

    var vals = ds.values;
    var vals2 = ds.values2 || null;
    var maxV = Math.max.apply(null, vals.concat(vals2 || [0]));
    var baseY = 166, topY = 30, scale = (baseY - topY) / (maxV * 1.12);
    var out = [
      '<line x1="48" y1="' + baseY + '" x2="376" y2="' + baseY + '" stroke="#334155" stroke-width="2"/>',
      '<line x1="48" y1="22" x2="48" y2="' + baseY + '" stroke="#334155" stroke-width="2"/>',
      '<text x="38" y="172" text-anchor="end" font-size="18" fill="#334155">0</text>'
    ];

    if (chartType === 'line') {
      var pts = [];
      for (var k = 0; k < vals.length; k++) {
        var lx = 86 + k * (264 / Math.max(1, vals.length - 1));
        var ly2 = baseY - vals[k] * scale;
        pts.push(lx.toFixed(1) + ',' + ly2.toFixed(1));
        out.push('<circle cx="' + lx.toFixed(1) + '" cy="' + ly2.toFixed(1) + '" r="5" fill="#1d4ed8"/>');
        out.push('<text x="' + lx.toFixed(1) + '" y="' + (ly2 - 10).toFixed(1) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">' + vals[k] + '</text>');
        out.push('<text x="' + lx.toFixed(1) + '" y="192" text-anchor="middle" font-size="18" fill="#0f172a">' + ds.labels[k] + '</text>');
      }
      out.unshift('<polyline points="' + pts.join(' ') + '" fill="none" stroke="#1d4ed8" stroke-width="3"/>');
    } else if (chartType === 'double-bar' && vals2) {
      for (var j = 0; j < vals.length; j++) {
        var gx = 84 + j * 102;
        var h1 = vals[j] * scale;
        var h2 = vals2[j] * scale;
        out.push('<rect x="' + gx + '" y="' + (baseY - h1).toFixed(1) + '" width="30" height="' + h1.toFixed(1) + '" rx="3" fill="#2563eb"/>');
        out.push('<rect x="' + (gx + 34) + '" y="' + (baseY - h2).toFixed(1) + '" width="30" height="' + h2.toFixed(1) + '" rx="3" fill="#0f766e"/>');
        out.push('<text x="' + (gx + 15) + '" y="' + (baseY - h1 - 6).toFixed(1) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">' + vals[j] + '</text>');
        out.push('<text x="' + (gx + 49) + '" y="' + (baseY - h2 - 6).toFixed(1) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#0f766e">' + vals2[j] + '</text>');
        out.push('<text x="' + (gx + 32) + '" y="192" text-anchor="middle" font-size="18" fill="#0f172a">' + ds.labels[j] + '</text>');
      }
    } else {
      var step = 300 / vals.length;
      for (var b = 0; b < vals.length; b++) {
        var bx = 68 + b * step;
        var bh = vals[b] * scale;
        out.push('<rect x="' + bx.toFixed(1) + '" y="' + (baseY - bh).toFixed(1) + '" width="42" height="' + bh.toFixed(1) + '" rx="4" fill="' + colors[b % colors.length] + '"/>');
        out.push('<text x="' + (bx + 21).toFixed(1) + '" y="' + (baseY - bh - 6).toFixed(1) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">' + vals[b] + '</text>');
        out.push('<text x="' + (bx + 21).toFixed(1) + '" y="192" text-anchor="middle" font-size="18" fill="#0f172a">' + ds.labels[b] + '</text>');
      }
    }
    return '<svg viewBox="0 0 400 208" style="width:100%;max-width:440px;display:block;margin:8px auto;background:#f8fafc;border-radius:10px;border:1px solid #cbd5e1">' + out.join('') + '</svg>';
  }

  function widget(container, ctx) {
    var h = root.KL.ui.h;
    var bi = root.KL.ui.bi;
    var clear = root.KL.ui.clear;

    var state = {
      datasetId: 'share',
      chartType: 'bar',
      solvedShare: false,
      solvedTrend: false,
      solvedCompare: false
    };

    function sync() {
      var done = tasksDone(state);
      for (var i = 0; i < done.length; i++) ctx.done(done[i]);
    }

    function render() {
      clear(container);
      var ds = DATASETS[state.datasetId];
      var ev = evaluateChoice(state.datasetId, state.chartType);

      var dsRow = h('div', { class: 'wk-row' });
      ['share', 'trend', 'compare'].forEach(function (id) {
        dsRow.appendChild(h('button', {
          type: 'button',
          class: 'wk-btn' + (state.datasetId === id ? ' is-active' : ''),
          onClick: function () {
            state.datasetId = id;
            state.chartType = 'bar';
            render();
          }
        }, [bi({ vi: DATASETS[id].vi, en: DATASETS[id].en })]));
      });

      var chartTypes = [
        { id: 'bar', vi: 'Biểu đồ cột', en: 'Bar chart' },
        { id: 'double-bar', vi: 'Biểu đồ cột kép', en: 'Double bar' },
        { id: 'pie', vi: 'Hình quạt tròn', en: 'Pie chart' },
        { id: 'line', vi: 'Đoạn thẳng', en: 'Line chart' }
      ];
      var chRow = h('div', { class: 'wk-row' });
      chartTypes.forEach(function (ct) {
        chRow.appendChild(h('button', {
          type: 'button',
          class: 'wk-btn' + (state.chartType === ct.id ? ' is-active' : ''),
          onClick: function () {
            state.chartType = ct.id;
            var check = evaluateChoice(state.datasetId, ct.id);
            if (check.ok) {
              if (state.datasetId === 'share') state.solvedShare = true;
              if (state.datasetId === 'trend') state.solvedTrend = true;
              if (state.datasetId === 'compare') state.solvedCompare = true;
            }
            sync();
            render();
          }
        }, [bi({ vi: ct.vi, en: ct.en })]));
      });

      var figBox = h('div');
      figBox.innerHTML = drawChartSvg(ds, state.chartType);

      var msg = h('div', { class: 'wk-msg' }, [
        bi({ vi: ev.feedbackVi, en: ev.feedbackEn })
      ]);

      container.appendChild(dsRow);
      container.appendChild(chRow);
      container.appendChild(figBox);
      container.appendChild(msg);
    }

    render();
  }

  widget.model = model;
  root.KL.registerWidget('m8-data-charts/chart-picker', widget);
})(typeof window === 'undefined' ? globalThis : window);
