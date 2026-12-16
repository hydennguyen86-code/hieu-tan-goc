/* Interactive widget for p8-fluid-pressure:
   Diver Depth & Pascal Hydraulic Press Lab.
   Qualitative depth pressure (no p = d·h formula, faithful to KHTN 8 KNTT),
   ear-popping alert on rapid depth jump, and scaled hydraulic press F2 = F1 * (S2 / S1). */
(function (root) {
  'use strict';

  var MAX_DEPTH = 20;

  function depthLevel(depthM) {
    var d = Math.max(0, Math.min(MAX_DEPTH, Number(depthM) || 0));
    if (d === 0) return { code: 'surface', vi: 'Mặt thoáng (chỉ có khí quyển)', en: 'Surface (air only)' };
    if (d < 6) return { code: 'low', vi: 'Áp suất nhỏ', en: 'Low pressure' };
    if (d < 12) return { code: 'medium', vi: 'Áp suất trung bình', en: 'Medium pressure' };
    return { code: 'high', vi: 'Áp suất lớn', en: 'High pressure' };
  }

  /* Arrow shaft length strictly proportional to depth (12 px base + 2 px/m). */
  function arrowLen(depthM) {
    var d = Math.max(0, Math.min(MAX_DEPTH, Number(depthM) || 0));
    return 12 + d * 2;
  }

  /* Rapid depth change >= 6 m triggers eardrum imbalance alert (vòi tai hasn't equalized). */
  function earAlert(prevM, nextM) {
    var delta = Math.abs((Number(nextM) || 0) - (Number(prevM) || 0));
    return delta >= 6;
  }

  /* Pascal's principle: p1 = p2 => F2 = F1 * (S2 / S1). */
  function transmit(F1, S1, S2) {
    var f1 = Number(F1);
    var s1 = Number(S1);
    var s2 = Number(S2);
    if (!(f1 >= 0) || !(s1 > 0) || !(s2 > 0)) {
      return { p: 0, F2: 0, ratio: 0 };
    }
    var ratio = s2 / s1;
    var p = f1 / s1;
    var F2 = f1 * ratio;
    return {
      p: Math.round(p * 100) / 100,
      F2: Math.round(F2 * 100) / 100,
      ratio: Math.round(ratio * 100) / 100
    };
  }

  function tasksDone(state) {
    var s = state || {};
    var done = [];
    if (s.reachedDeep) done.push('deep');
    if (s.triggeredEar) done.push('ear');
    if (s.testedPascal) done.push('pascal');
    return done;
  }

  function widget(host, ctx) {
    var h = KL.ui.h;
    var bi = KL.ui.bi;
    var svg = KL.svg;

    var state = {
      depth: 0,
      prevDepth: 0,
      earPop: false,
      F1: 100,
      S1: 20,
      S2: 40,
      reachedDeep: false,
      triggeredEar: false,
      testedPascal: false
    };

    var stageEl = h('div', { className: 'kl-stage' });
    var infoEl = h('div', { className: 'kl-readout' });
    var ctrlEl = h('div', { className: 'kl-controls' });
    host.appendChild(stageEl);
    host.appendChild(infoEl);
    host.appendChild(ctrlEl);

    function syncTasks() {
      tasksDone(state).forEach(function (id) {
        if (ctx && ctx.done) ctx.done(id);
      });
    }

    function setDepth(next) {
      var prev = state.depth;
      state.prevDepth = prev;
      state.depth = Math.max(0, Math.min(MAX_DEPTH, next));
      state.earPop = earAlert(prev, state.depth);
      if (state.depth >= 12) state.reachedDeep = true;
      if (state.earPop) state.triggeredEar = true;
      syncTasks();
      render();
    }

    function setPress(F1, S2) {
      state.F1 = F1;
      state.S2 = S2;
      var res = transmit(state.F1, state.S1, state.S2);
      if (res.ratio >= 4 && res.F2 >= 400) state.testedPascal = true;
      syncTasks();
      render();
    }

    function render() {
      KL.ui.clear(stageEl);
      KL.ui.clear(infoEl);
      KL.ui.clear(ctrlEl);

      var s = svg.create(420, 230, {
        alt: 'Water depth pressure tank and Pascal hydraulic press diagram'
      });

      /* Left panel: Water column (0..20 m, y = 40..200, scale 8 px per meter) */
      s.appendChild(svg.el('rect', {
        x: 16, y: 24, width: 176, height: 186, rx: 10,
        fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 2
      }));
      s.appendChild(svg.el('rect', {
        x: 16, y: 24, width: 176, height: 16, rx: 4,
        fill: '#f8fafc', stroke: 'none'
      }));
      s.appendChild(svg.el('line', {
        x1: 16, y1: 40, x2: 192, y2: 40,
        stroke: '#0284c7', 'stroke-width': 2
      }));

      /* Depth ticks: 0, 10, 20 m strictly to scale (8 px/m) */
      [0, 10, 20].forEach(function (m) {
        var ty = 40 + m * 8;
        s.appendChild(svg.el('line', {
          x1: 16, y1: ty, x2: 24, y2: ty, stroke: '#0369a1', 'stroke-width': 1.5
        }));
        var lbl = svg.el('text', {
          x: 28, y: ty + 4, 'font-size': 11, fill: '#0369a1', 'font-weight': 600
        });
        lbl.textContent = m + ' m';
        s.appendChild(lbl);
      });

      var diverY = 40 + state.depth * 8;
      var diverX = 116;
      var len = arrowLen(state.depth);

      /* Diver capsule */
      s.appendChild(svg.el('circle', {
        cx: diverX, cy: diverY, r: 12,
        fill: state.earPop ? '#fef3c7' : '#ffffff',
        stroke: state.earPop ? '#d97706' : '#0f172a',
        'stroke-width': 2
      }));
      var dTxt = svg.el('text', {
        x: diverX, y: diverY + 4, 'text-anchor': 'middle', 'font-size': 10,
        'font-weight': 700, fill: '#0f172a'
      });
      dTxt.textContent = state.depth + 'm';
      s.appendChild(dTxt);

      /* 4 inward arrows (all directions) when underwater */
      if (state.depth > 0) {
        var color = state.depth >= 12 ? '#dc2626' : '#0284c7';
        var dirs = [
          [diverX - 14 - len, diverY, diverX - 14, diverY],
          [diverX + 14 + len, diverY, diverX + 14, diverY],
          [diverX, Math.max(42, diverY - 14 - len * 0.6), diverX, diverY - 14],
          [diverX, Math.min(206, diverY + 14 + len * 0.6), diverX, diverY + 14]
        ];
        dirs.forEach(function (pts) {
          s.appendChild(svg.el('line', {
            x1: pts[0], y1: pts[1], x2: pts[2], y2: pts[3],
            stroke: color, 'stroke-width': 2.5
          }));
        });
      }

      /* Right panel: Pascal Hydraulic Press (pistons scaled by S1:S2) */
      var res = transmit(state.F1, state.S1, state.S2);
      var w1 = 22;
      var w2 = Math.min(96, Math.round(w1 * res.ratio));
      var x1 = 232;
      var x2 = 404 - w2;

      s.appendChild(svg.el('rect', {
        x: 206, y: 24, width: 202, height: 186, rx: 10,
        fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.5
      }));

      /* U-tube fluid */
      s.appendChild(svg.el('path', {
        d: 'M ' + x1 + ' 110 L ' + x1 + ' 182 L ' + (x2 + w2) + ' 182 L ' + (x2 + w2) + ' 110 L ' +
           x2 + ' 110 L ' + x2 + ' 156 L ' + (x1 + w1) + ' 156 L ' + (x1 + w1) + ' 110 Z',
        fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 2
      }));

      /* Pistons */
      s.appendChild(svg.el('rect', {
        x: x1, y: 98, width: w1, height: 12, fill: '#475569'
      }));
      s.appendChild(svg.el('rect', {
        x: x2, y: 98, width: w2, height: 12, fill: '#1e293b'
      }));

      /* Labels */
      var t1 = svg.el('text', {
        x: x1 + w1 / 2, y: 84, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: '#0f172a'
      });
      t1.textContent = 'F1=' + state.F1 + 'N';
      s.appendChild(t1);

      var t2 = svg.el('text', {
        x: x2 + w2 / 2, y: 84, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: '#dc2626'
      });
      t2.textContent = 'F2=' + res.F2 + 'N';
      s.appendChild(t2);

      var ts1 = svg.el('text', {
        x: x1 + w1 / 2, y: 200, 'text-anchor': 'middle', 'font-size': 11, fill: '#334155'
      });
      ts1.textContent = 'S1=' + state.S1;
      s.appendChild(ts1);

      var ts2 = svg.el('text', {
        x: x2 + w2 / 2, y: 200, 'text-anchor': 'middle', 'font-size': 11, fill: '#334155'
      });
      ts2.textContent = 'S2=' + state.S2;
      s.appendChild(ts2);

      stageEl.appendChild(s);

      /* Readout */
      var lvl = depthLevel(state.depth);
      infoEl.appendChild(bi({
        vi: 'Độ sâu: ' + state.depth + ' m — ' + lvl.vi + '. Máy nén: F₂ = ' + res.F2 + ' N (tỉ số S₂/S₁ = ' + res.ratio + ').',
        en: 'Depth: ' + state.depth + ' m — ' + lvl.en + '. Press: F₂ = ' + res.F2 + ' N (ratio S₂/S₁ = ' + res.ratio + ').'
      }));

      if (state.earPop) {
        var warn = h('div', { className: 'kl-alert' });
        warn.appendChild(bi({
          vi: 'Cảnh báo ù tai: độ sâu đổi đột ngột → vòi tai chưa kịp cân bằng áp suất hai bên màng nhĩ!',
          en: 'Ear-pop alert: sudden depth jump — the Eustachian tube has not equalized pressure across the eardrum!'
        }));
        infoEl.appendChild(warn);
      }

      /* Depth slider & quick jump buttons */
      var row1 = h('div', { className: 'kl-row' });
      var slider = h('input', {
        type: 'range', min: '0', max: String(MAX_DEPTH), step: '1', value: String(state.depth)
      });
      slider.addEventListener('change', function () { setDepth(Number(slider.value)); });
      row1.appendChild(bi({ vi: 'Độ sâu lặn:', en: 'Dive depth:' }));
      row1.appendChild(slider);

      [0, 6, 14, 20].forEach(function (m) {
        var btn = h('button', { type: 'button', className: 'kl-btn' }, m + ' m');
        btn.addEventListener('click', function () { setDepth(m); });
        row1.appendChild(btn);
      });
      ctrlEl.appendChild(row1);

      /* Hydraulic press buttons */
      var row2 = h('div', { className: 'kl-row' });
      row2.appendChild(bi({ vi: 'Pit-tông lớn S₂ (S₁ = 20 cm², F₁ = 100 N):', en: 'Large piston S₂ (S₁ = 20 cm², F₁ = 100 N):' }));
      [40, 80, 160].forEach(function (s2) {
        var btn = h('button', { type: 'button', className: 'kl-btn' }, 'S₂ = ' + s2 + ' cm²');
        btn.addEventListener('click', function () { setPress(state.F1, s2); });
        row2.appendChild(btn);
      });
      ctrlEl.appendChild(row2);
    }

    render();
  }

  widget.model = {
    MAX_DEPTH: MAX_DEPTH,
    depthLevel: depthLevel,
    arrowLen: arrowLen,
    earAlert: earAlert,
    transmit: transmit,
    tasksDone: tasksDone
  };

  KL.registerWidget('p8-fluid-pressure/diver-depth', widget);
})(typeof window === 'undefined' ? globalThis : window);
