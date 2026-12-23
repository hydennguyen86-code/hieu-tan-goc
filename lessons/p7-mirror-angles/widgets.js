/* p7-mirror-angles/widgets.js — Interactive angled mirrors & kaleidoscope lab.
 * Exact successive geometric reflections around mirror vertex (Rule 70 & Rule 75).
 * Only offers hinge angles where 360/theta is EVEN (90, 60, 45, 20 deg) so n = 360/theta - 1 holds for every object position
 * and never leaks p1 (30 deg -> 11) or p2 (36 deg -> 9).
 * Task 1 (predict-images): predict image count at 60 deg (5 images) before revealing reflected images.
 * Task 2 (compare-angles): test at least 3 hinge angles (90, 60, 45, 20 deg) to verify n = 360/theta - 1.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* All angles have even 360/theta: 4, 6, 8, 18 (Rule 52 & 75: no 30 deg / 36 deg leak) */
  var ANGLES = [90, 60, 45, 20];

  function normDeg(d) {
    var r = d % 360;
    return r < 0 ? r + 360 : r;
  }

  var model = {
    ANGLES: ANGLES,
    imageCount: function (thetaDeg) {
      return Math.round(360 / thetaDeg) - 1;
    },
    computeReflections: function (cx, cy, radius, thetaDeg, objAlphaDeg) {
      var alpha = typeof objAlphaDeg === 'number' ? objAlphaDeg : thetaDeg * 0.4;
      var points = [{ deg: normDeg(alpha), flips: 0, isObject: true }];
      var queue = [points[0]];

      function hasDeg(deg) {
        for (var i = 0; i < points.length; i++) {
          var diff = Math.abs(points[i].deg - deg);
          if (diff < 0.05 || Math.abs(diff - 360) < 0.05) return true;
        }
        return false;
      }

      var guard = 0;
      while (queue.length && guard < 80) {
        guard++;
        var cur = queue.shift();
        var candidates = [normDeg(-cur.deg), normDeg(2 * thetaDeg - cur.deg)];
        for (var c = 0; c < candidates.length; c++) {
          var nd = candidates[c];
          if (!hasDeg(nd)) {
            var pt = { deg: nd, flips: cur.flips + 1, isObject: false };
            points.push(pt);
            queue.push(pt);
          }
        }
      }

      return points.map(function (p) {
        var rad = (p.deg * Math.PI) / 180;
        return {
          deg: Math.round(p.deg * 100) / 100,
          flips: p.flips,
          isObject: p.isObject,
          x: Math.round((cx + radius * Math.cos(rad)) * 10) / 10,
          y: Math.round((cy - radius * Math.sin(rad)) * 10) / 10
        };
      });
    },
    check: function (taskId, val) {
      if (taskId === 'predict-images') return Number(val) === 5;
      if (taskId === 'compare-angles') return Number(val) >= 3;
      return false;
    }
  };

  function addBiText(S, svg, x, y, vi, en, opts) {
    var g = S.el('g', { class: 'bi-svg' });
    var fs = (opts && opts.size) || 21;
    var anchor = (opts && opts.anchor) || 'middle';
    var weight = (opts && opts.weight) || 700;
    var fill = (opts && opts.fill) || '#0f172a';
    var enFs = Math.max(18, fs - 3);
    var gap = Math.max(24, Math.ceil(fs * 1.12));
    g.appendChild(S.el('text', { x: x, y: y, 'text-anchor': anchor, 'font-size': fs, 'font-weight': weight, fill: fill, class: 'vi', text: vi }));
    g.appendChild(S.el('text', { x: x, y: y + gap, 'text-anchor': anchor, 'font-size': enFs, 'font-weight': weight, fill: fill, class: 'en', text: en }));
    svg.appendChild(g);
  }

  function kaleidoscopeWidget(host, ctx) {
    var ui = KL.ui, S = KL.svg;
    var state = {
      theta: 60,
      unlocked: false,
      visited: {},
      reported: {}
    };

    var readout = ui.h('div', { class: 'kl-readout', 'aria-live': 'polite' });
    var svgWrap = ui.h('div', { class: 'kl-svg-wrap' });
    var controls = ui.h('div', { class: 'kl-controls' });
    var status = ui.h('div', { class: 'kl-status', 'aria-live': 'polite' });

    function markDone(id) {
      if (state.reported[id]) return;
      state.reported[id] = true;
      if (ctx && ctx.done) ctx.done(id);
    }

    function predictImages(n) {
      var ok = model.check('predict-images', n);
      ui.clear(status);
      if (ok) {
        state.unlocked = true;
        state.theta = 60;
        state.visited['60'] = true;
        status.appendChild(ui.bi({
          vi: 'Đúng rồi! Góc 60° chia 360° thành 6 phần chẵn: 1 vật thật và 5 ảnh. Hãy thử các góc chẵn khác!',
          en: 'Right! A 60° angle splits 360° into 6 even wedges: 1 real object and 5 images. Try other even angles!'
        }, 'span'));
      } else {
        status.appendChild(ui.bi({
          vi: 'Chưa khớp. Vòng tròn chia được mấy phần? Phần nào là vật thật?',
          en: 'Not quite. How many parts does the circle make? Which part holds the real object?'
        }, 'span'));
      }
      render();
      if (ok) markDone('predict-images');
    }

    function setAngle(ang) {
      state.theta = Number(ang);
      if (state.unlocked) state.visited[String(state.theta)] = true;   // counts only when the images can be seen
      var count = Object.keys(state.visited).length;
      var ok = model.check('compare-angles', count);
      if (ok) {
        ui.clear(status);
        status.appendChild(ui.bi({
          vi: 'Đã thử ' + count + ' góc ghép có 360°/θ chẵn: góc nhỏ hơn cho nhiều ảnh hơn.',
          en: 'Tested ' + count + ' even-divisor angles: smaller hinge angles yield more images.'
        }, 'span'));
      }
      render();
      if (ok) markDone('compare-angles');
    }

    function render() {
      var nImg = model.imageCount(state.theta);
      ui.clear(readout);
      readout.appendChild(ui.bi({
        vi: 'Góc ghép θ = ' + state.theta + '°' +
          (state.unlocked ? (' · Số ảnh: ' + nImg + ' · Tổng phần quạt: ' + (nImg + 1)) : ' · Số ảnh: ? (dự đoán ở góc 60° trước)'),
        en: 'Hinge angle θ = ' + state.theta + '°' +
          (state.unlocked ? (' · Images: ' + nImg + ' · Total wedges: ' + (nImg + 1)) : ' · Images: ? (predict at 60° first)')
      }, 'span'));

      ui.clear(svgWrap);
      var svg = S.el('svg', {
        viewBox: '0 0 400 370',
        role: 'group',
        'aria-label': 'Mô phỏng hai gương phẳng ghép góc và các vị trí ảnh phản xạ quanh đỉnh gương / Angled mirrors and exact reflected images around the hinge'
      });
      svg.appendChild(S.el('rect', { x: 4, y: 4, width: 392, height: 362, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));

      var cx = 104, cy = 178, mirrorLen = 82, objR = 54;
      var thetaRad = (state.theta * Math.PI) / 180;

      var sectors = Math.round(360 / state.theta);
      for (var s = 0; s < sectors; s++) {
        var aRad = ((s * state.theta) * Math.PI) / 180;
        svg.appendChild(S.el('line', {
          x1: cx, y1: cy,
          x2: Math.round((cx + mirrorLen * Math.cos(aRad)) * 10) / 10,
          y2: Math.round((cy - mirrorLen * Math.sin(aRad)) * 10) / 10,
          stroke: '#e2e8f0', 'stroke-width': 1.5, 'stroke-dasharray': '4 4'
        }));
      }

      svg.appendChild(S.el('line', { x1: cx, y1: cy, x2: cx + mirrorLen, y2: cy, stroke: '#0369a1', 'stroke-width': 5, 'stroke-linecap': 'round' }));
      svg.appendChild(S.el('line', {
        x1: cx, y1: cy,
        x2: Math.round((cx + mirrorLen * Math.cos(thetaRad)) * 10) / 10,
        y2: Math.round((cy - mirrorLen * Math.sin(thetaRad)) * 10) / 10,
        stroke: '#0369a1', 'stroke-width': 5, 'stroke-linecap': 'round'
      }));
      svg.appendChild(S.el('circle', { cx: cx, cy: cy, r: 5, fill: '#0f172a' }));

      var pts = model.computeReflections(cx, cy, objR, state.theta);
      pts.forEach(function (pt) {
        if (!pt.isObject && !state.unlocked) return;
        svg.appendChild(S.el('circle', {
          cx: pt.x, cy: pt.y,
          r: pt.isObject ? 9 : 7,
          fill: pt.isObject ? '#dc2626' : (pt.flips % 2 === 0 ? '#16a34a' : '#2563eb'),
          stroke: '#ffffff', 'stroke-width': 1.8
        }));
      });

      svg.appendChild(S.el('rect', { x: 204, y: 12, width: 184, height: 346, rx: 12, fill: '#ffffff', stroke: '#cbd5e1', 'stroke-width': 1.6 }));
      addBiText(S, svg, 296, 38, 'θ = ' + state.theta + '°', 'Angle ' + state.theta + '°', { size: 21, weight: 800, fill: '#0f172a' });

      svg.appendChild(S.el('rect', { x: 214, y: 74, width: 164, height: 64, rx: 10, fill: '#eff6ff', stroke: '#93c5fd', 'stroke-width': 1.6 }));
      if (state.unlocked) {
        addBiText(S, svg, 296, 102, 'Số ảnh: ' + nImg, 'Images: ' + nImg, { size: 21, weight: 800, fill: '#1d4ed8' });
        addBiText(S, svg, 296, 166, 'Phần: ' + (nImg + 1), 'Wedges: ' + (nImg + 1), { size: 21, fill: '#334155' });
      } else {
        addBiText(S, svg, 296, 102, 'Số ảnh: ?', 'Images: ?', { size: 21, weight: 800, fill: '#b45309' });
        addBiText(S, svg, 296, 166, 'Đoán trước', 'Predict', { size: 21, fill: '#475569' });
      }

      svg.appendChild(S.el('circle', { cx: 224, cy: 222, r: 7.5, fill: '#dc2626' }));
      addBiText(S, svg, 238, 224, 'Vật thật', 'Object', { size: 21, anchor: 'start', fill: '#1e293b' });

      svg.appendChild(S.el('circle', { cx: 224, cy: 270, r: 7, fill: '#2563eb' }));
      addBiText(S, svg, 238, 272, 'Lam: lẻ', 'Blue: odd', { size: 21, anchor: 'start', fill: '#1e293b' });

      svg.appendChild(S.el('circle', { cx: 224, cy: 318, r: 7, fill: '#16a34a' }));
      addBiText(S, svg, 238, 320, 'Lục: chẵn', 'Green: even', { size: 21, anchor: 'start', fill: '#1e293b' });

      svgWrap.appendChild(svg);
    }

    var row1 = ui.h('div', { class: 'kl-row' }, [
      ui.bi({ vi: '1) Dự đoán số ảnh ở góc 60° (không tính vật thật): ', en: '1) Predict image count at 60° (excluding real object): ' }, 'span')
    ]);
    [3, 5, 6].forEach(function (n) {
      row1.appendChild(ui.h('button', {
        type: 'button',
        'data-pred-images': String(n),
        onclick: function () { predictImages(n); }
      }, [ui.bi({ vi: n + ' ảnh', en: n + ' images' }, 'span')]));
    });

    var row2 = ui.h('div', { class: 'kl-row' }, [
      ui.bi({ vi: '2) Chọn góc ghép có 360°/θ chẵn (thử ít nhất 3 góc): ', en: '2) Choose an even-divisor angle (try at least 3): ' }, 'span')
    ]);
    ANGLES.forEach(function (ang) {
      row2.appendChild(ui.h('button', {
        type: 'button',
        'data-angle': String(ang),
        onclick: function () { setAngle(ang); }
      }, [ui.bi({ vi: ang + '°', en: ang + '°' }, 'span')]));
    });

    controls.appendChild(row1);
    controls.appendChild(row2);
    host.appendChild(readout);
    host.appendChild(svgWrap);
    host.appendChild(controls);
    host.appendChild(status);
    render();
  }

  kaleidoscopeWidget.model = model;
  KL.registerWidget('p7-mirror-angles/kaleidoscope-lab', kaleidoscopeWidget);
})(typeof window !== 'undefined' ? window : globalThis);
