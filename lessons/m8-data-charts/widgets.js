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
        reasonVi: 'Cần so hai nhóm ở từng hạng mục nên hai cột ghép cạnh nhau dễ đối chiếu nhất.',
        reasonEn: 'To compare two groups in each category, side-by-side bars are the easiest to read.'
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
      unitVi: 'Tỉ lệ %',
      unitEn: 'Share in %',
      hintVi: 'Loại này chưa cho thấy mỗi phần chiếm bao nhiêu trong 100%. Em thử loại khác.',
      hintEn: 'This one does not show each part’s share of 100%. Try another.',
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
      unitVi: 'Nhiệt độ °C',
      unitEn: 'Temperature in °C',
      hintVi: 'Loại này chưa cho thấy rõ sự tăng giảm theo thời gian. Em thử loại khác.',
      hintEn: 'This one does not show the change over time clearly. Try another.',
      vi: 'Nhiệt độ trung bình 4 tháng (°C, giả sử)',
      en: 'Average temp over 4 months (°C, assumed)',
      isTimeSeries: true,
      showsShare: false,
      seriesCount: 1,
      labels: ['T1', 'T2', 'T3', 'T4'],
      labelsEn: ['Jan', 'Feb', 'Mar', 'Apr'],
      values: [18, 20, 24, 28]
    },
    compare: {
      id: 'compare',
      unitVi: 'Số cây',
      unitEn: 'Number of trees',
      hintVi: 'Loại này chưa đặt được số cây của hai lớp cạnh nhau ở từng đợt. Em thử loại khác.',
      hintEn: 'This one does not put the two classes side by side for each round. Try another.',
      vi: 'Số cây trồng lớp 8A và 8B (3 đợt)',
      en: 'Trees planted: 8A vs 8B (3 rounds)',
      isTimeSeries: false,
      showsShare: false,
      seriesCount: 2,
      labels: ['Đợt 1', 'Đợt 2', 'Đợt 3'],
      labelsEn: ['Rd 1', 'Rd 2', 'Rd 3'],
      values: [14, 18, 22],
      values2: [12, 20, 16]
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
        : ds.hintVi,
      feedbackEn: ok
        ? 'Good fit! ' + rec.reasonEn
        : ds.hintEn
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
    tasksDone: tasksDone,
    drawChartSvg: drawChartSvg
  };

  function polar(cx, cy, r, deg) {
    var rad = (deg - 90) * Math.PI / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }

  var FS = 21, H = 258, BASE_Y = 166, TOP_Y = 58;

  /* A label: once when both languages read the same, otherwise the English sits in the same place and shows in EN mode. */
  function label(x, y, vi, en, opts) {
    opts = opts || {};
    var at = ' y="' + y.toFixed(1) + '" x="' + x.toFixed(1) + '" text-anchor="' + (opts.anchor || 'middle') + '" font-size="' + FS + '"' +
      (opts.weight ? ' font-weight="' + opts.weight + '"' : '') + ' fill="' + (opts.fill || '#0f172a') + '">';
    if (vi === en) return '<text' + at + vi + '</text>';
    return '<g class="bi-svg"><text class="vi"' + at + vi + '</text><text class="en en-swap"' + at + en + '</text></g>';
  }
  /* A category name under the axis: a two-word name that is wider than its place goes on two lines. */
  function category(x, vi, en, step) {
    var words = vi.split(' ');
    if (words.length === 2 && vi.length * 0.55 * FS > step) {
var at = ' x="' + x.toFixed(1) + '" text-anchor="middle" font-size="' + FS + '" fill="#0f172a">';
      return '<g class="bi-svg"><text class="vi" y="191"' + at + words[0] + '</text><text class="vi" y="213"' + at + words[1] + '</text>' +
        '<text class="en en-swap" y="191"' + at + en + '</text></g>';
    }
    return label(x, 191, vi, en);
  }
  /* The line under the picture: what the numbers are, or what this chart type leaves out. */
  function captionOf(ds, chartType) {
    if (chartType && chartType !== 'double-bar' && ds.values2) return { vi: 'Chỉ vẽ được lớp 8A', en: 'Only class 8A is shown' };
    if (chartType === 'double-bar' && !ds.values2) return { vi: 'Chỉ có một nhóm số liệu để vẽ', en: 'There is only one group to draw' };
    return { vi: ds.unitVi + ' (số liệu giả sử)', en: ds.unitEn + ' (assumed data)' };
  }
  function frame(parts, ds, chartType) {
    var cap = captionOf(ds, chartType);
    parts.push(label(200, 245, cap.vi, cap.en, { weight: 700, fill: '#334155' }));
    return '<svg viewBox="0 0 400 ' + H + '" role="img" aria-label="' + cap.vi + '" style="width:100%;max-width:440px;display:block;margin:8px auto;background:#f8fafc;border-radius:10px;border:1px solid #cbd5e1">' + parts.join('') + '</svg>';
  }

  /* Before a chart is picked the learner sees the plain table of the data set. */
  function drawTable(ds) {
    var two = !!ds.values2, out = [], y0 = two ? 74 : 40, step = two ? 48 : 44;
    if (two) out.push(label(230, 34, '8A', '8A', { weight: 700, fill: '#1d4ed8' }), label(320, 34, '8B', '8B', { weight: 700, fill: '#0f766e' }));
    ds.values.forEach(function (v, i) {
      var y = y0 + i * step;
      out.push('<line x1="40" y1="' + (y + 13) + '" x2="360" y2="' + (y + 13) + '" stroke="#cbd5e1" stroke-width="1.5"/>');
      out.push(label(56, y, ds.labels[i], ds.labelsEn[i], { anchor: 'start' }));
      out.push(label(two ? 230 : 300, y, String(v), String(v), { weight: 700 }));
      if (two) out.push(label(320, y, String(ds.values2[i]), String(ds.values2[i]), { weight: 700 }));
    });
    return frame(out, ds, null);
  }

  function drawChartSvg(ds, chartType) {
    var colors = ['#2563eb', '#0f766e', '#d97706', '#dc2626'];
    if (!chartType) return drawTable(ds);
    if (chartType === 'pie') {
      var p = pieAngles(ds.values);
      var cx = 86, cy = 108, r = 72;
      var start = 0, parts = [];
      for (var i = 0; i < p.angles.length; i++) {
        var end = start + p.angles[i];
        var p1 = polar(cx, cy, r, start);
        var p2 = polar(cx, cy, r, end);
        var large = p.angles[i] > 180 ? 1 : 0;
        parts.push('<path class="slice" d="M' + cx + ',' + cy + ' L' + p1.x.toFixed(2) + ',' + p1.y.toFixed(2) +
          ' A' + r + ',' + r + ' 0 ' + large + ',1 ' + p2.x.toFixed(2) + ',' + p2.y.toFixed(2) +
          ' Z" fill="' + colors[i % colors.length] + '" stroke="#ffffff" stroke-width="2"/>');
        var ly = 62 + i * 36, share = ' (' + Math.round(p.percents[i]) + '%)';
        parts.push('<rect x="174" y="' + (ly - 15) + '" width="16" height="16" rx="3" fill="' + colors[i % colors.length] + '"/>');
        parts.push(label(198, ly, ds.labels[i] + share, ds.labelsEn[i] + share, { anchor: 'start', weight: 700 }));
        start = end;
      }
      return frame(parts, ds, chartType);
    }

    var vals = ds.values;
    var vals2 = chartType === 'double-bar' ? ds.values2 || null : null;
    var maxV = Math.max.apply(null, vals.concat(ds.values2 || [0]));
    var scale = (BASE_Y - TOP_Y) / maxV;
    var out = [
      '<line x1="48" y1="' + BASE_Y + '" x2="384" y2="' + BASE_Y + '" stroke="#334155" stroke-width="2"/>',
      '<line x1="48" y1="38" x2="48" y2="' + BASE_Y + '" stroke="#334155" stroke-width="2"/>',
      label(38, BASE_Y + 7, '0', '0', { anchor: 'end', fill: '#334155' })
    ];
    var step = 328 / vals.length;
    function column(x, w, v, fill, ink) {
      var h = v * scale;
      out.push('<rect class="bar" x="' + x.toFixed(1) + '" y="' + (BASE_Y - h).toFixed(2) + '" width="' + w + '" height="' + h.toFixed(2) + '" fill="' + fill + '"/>');
      out.push(label(x + w / 2, BASE_Y - h - 8, String(v), String(v), { weight: 700, fill: ink }));
    }

    if (chartType === 'line') {
      var pts = vals.map(function (v, k) { return [52 + step * (k + 0.5), BASE_Y - v * scale]; });
      out.push('<polyline class="trend" points="' + pts.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(2); }).join(' ') + '" fill="none" stroke="#1d4ed8" stroke-width="3"/>');
      pts.forEach(function (q, k) {
        out.push('<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(2) + '" r="5" fill="#1d4ed8"/>');
        out.push(label(q[0], q[1] - 14, String(vals[k]), String(vals[k]), { weight: 700, fill: '#1d4ed8' }));
      });
    } else if (vals2) {
      out.push('<rect x="64" y="8" width="16" height="16" rx="3" fill="#2563eb"/>', label(86, 23, '8A', '8A', { anchor: 'start', weight: 700, fill: '#1d4ed8' }));
      out.push('<rect x="132" y="8" width="16" height="16" rx="3" fill="#0f766e"/>', label(154, 23, '8B', '8B', { anchor: 'start', weight: 700, fill: '#0f766e' }));
      vals.forEach(function (v, j) {
        var mid = 52 + step * (j + 0.5);
        column(mid - 32, 30, v, '#2563eb', '#1d4ed8');
        column(mid + 2, 30, vals2[j], '#0f766e', '#0f766e');
      });
    } else {
      vals.forEach(function (v, b) { column(52 + step * (b + 0.5) - 21, 42, v, colors[b % colors.length], '#0f172a'); });
    }
    vals.forEach(function (v, c) { out.push(category(52 + step * (c + 0.5), ds.labels[c], ds.labelsEn[c], step)); });
    return frame(out, ds, chartType);
  }

  var CHART_TYPES = [
    { id: 'bar', vi: 'Biểu đồ cột', en: 'Bar chart' },
    { id: 'double-bar', vi: 'Cột ghép 2 nhóm', en: 'Paired bars' },
    { id: 'pie', vi: 'Hình quạt tròn', en: 'Pie chart' },
    { id: 'line', vi: 'Đoạn thẳng', en: 'Line chart' }
  ];

  function widget(container, ctx) {
    var h = root.KL.ui.h;
    var bi = root.KL.ui.bi;
    var clear = root.KL.ui.clear;

    /* Picking a chart type only draws it; the verdict comes when the learner locks the choice in. */
    var state = {
      datasetId: 'share',
      chartType: null,
      locked: false,
      solvedShare: false,
      solvedTrend: false,
      solvedCompare: false
    };

    var doneSent = {};
    function sync() {
      tasksDone(state).forEach(function (id) {
        if (!doneSent[id]) { doneSent[id] = true; ctx.done(id); }
      });
    }

    function message() {
      if (!state.chartType) return { vi: 'Em chọn một loại biểu đồ rồi xem nó cho thấy điều gì.', en: 'Pick a chart type and see what it shows.' };
      if (!state.locked) return { vi: 'Em xem hình đã cho thấy rõ điều cần biết chưa. Nếu rồi, bấm “Chốt”.', en: 'Does the picture clearly show what you need? If so, press “Lock it in”.' };
      var ev = evaluateChoice(state.datasetId, state.chartType);
      return { vi: ev.feedbackVi, en: ev.feedbackEn };
    }

    function choice(item, onPick) {
      return h('button', { type: 'button', 'data-value': item.id, 'aria-pressed': 'false', onclick: onPick }, [bi({ vi: item.vi, en: item.en })]);
    }
    var dsBtns = ['share', 'trend', 'compare'].map(function (id) {
      return choice(DATASETS[id], function () {
        if (state.datasetId === id) return;
        state.datasetId = id;
        state.chartType = null;
        state.locked = false;
        render();
      });
    });
    var chBtns = CHART_TYPES.map(function (ct) {
      return choice(ct, function () {
        state.chartType = ct.id;
        state.locked = false;
        render();
      });
    });
    var lockBtn = h('button.wk-btn', {
      type: 'button',
      'data-value': 'lock',
      onclick: function () {
        if (!state.chartType) return;
        state.locked = true;
        if (evaluateChoice(state.datasetId, state.chartType).ok) {
          if (state.datasetId === 'share') state.solvedShare = true;
          if (state.datasetId === 'trend') state.solvedTrend = true;
          if (state.datasetId === 'compare') state.solvedCompare = true;
        }
        render();
        sync();
      }
    }, [bi({ vi: 'Chốt', en: 'Lock it in' })]);

    var figBox = h('div');
    var msg = h('div.wk-msg', { 'aria-live': 'polite' });

    function render() {
      figBox.innerHTML = drawChartSvg(DATASETS[state.datasetId], state.chartType);
      clear(msg);
      msg.appendChild(bi(message()));
      dsBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-value') === state.datasetId)); });
      chBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-value') === state.chartType)); });
    }

    container.appendChild(h('div.wk-controls', null, [h('div.wk-seg', null, dsBtns)]));
    container.appendChild(figBox);
    container.appendChild(h('div.wk-controls', null, [h('div.wk-seg', null, chBtns), lockBtn]));
    container.appendChild(msg);
    render();
  }

  widget.model = model;
  root.KL.registerWidget('m8-data-charts/chart-picker', widget);
})(typeof window === 'undefined' ? globalThis : window);
