/* [Gemini] m8-similar-right/shadow-homothety — Đo chiều cao bằng bóng nắng và phép vị tự (hình đồng dạng phối cảnh) */
(function (root) {
  'use strict';
  var KL = root.KL;

  function close(x, y) { return Math.abs(x - y) < 1e-3; }

  function heightFromShadow(hStick, sStick, sPole) {
    if (sStick <= 0) return 0;
    return +(hStick * sPole / sStick).toFixed(3);
  }

  function isSimilarRight(t1, t2) {
    if (t1.acute != null && t2.acute != null) {
      if (close(t1.acute, t2.acute) || close(t1.acute + t2.acute, 90)) return 'acute';
      return null;
    }
    if (t1.leg1 && t1.leg2 && t2.leg1 && t2.leg2) {
      var a = [t1.leg1, t1.leg2].sort(function (x, y) { return x - y; });
      var b = [t2.leg1, t2.leg2].sort(function (x, y) { return x - y; });
      return close(a[0] / b[0], a[1] / b[1]) ? 'legs' : null;
    }
    if (t1.hyp && t1.leg && t2.hyp && t2.leg) {
      return close(t1.hyp / t2.hyp, t1.leg / t2.leg) ? 'hyp-leg' : null;
    }
    return null;
  }

  function homothety(points, O, k) {
    return points.map(function (p) {
      return [
        +(O[0] + k * (p[0] - O[0])).toFixed(2),
        +(O[1] + k * (p[1] - O[1])).toFixed(2)
      ];
    });
  }

  function rectSimilar(a, b, c, d) {
    if (a <= 0 || b <= 0 || c <= 0 || d <= 0) return false;
    var r1 = [a, b].sort(function (x, y) { return x - y; });
    var r2 = [c, d].sort(function (x, y) { return x - y; });
    return close(r1[0] / r2[0], r1[1] / r2[1]);
  }

  function tasksDone(state) {
    var out = {};
    if (state.changedShadow) out['t-shadow'] = true;
    if (state.switchedHomo) out['t-homo'] = true;
    if (state.triedShrink) out['t-shrink'] = true;
    if (state.triedEnlarge) out['t-enlarge'] = true;
    return out;
  }

  function shadowHomothety(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    var state = {
      mode: 'shadow',
      sPole: 6,
      k: 1.5,
      changedShadow: false,
      switchedHomo: false,
      triedShrink: false,
      triedEnlarge: false
    };

    var board = svg.create(400, 230, {
      alt: {
        vi: 'Mô phỏng đo chiều cao cột cờ bằng bóng nắng và phép đồng dạng phối cảnh tâm O',
        en: 'Interactive shadow-height measurement and central homothety from center O'
      }
    });
    var readout = h('p.wk-readout', { 'aria-live': 'polite' });
    var note = h('p.wk-msg', { 'aria-live': 'polite' });

    function checkTasks() {
      var done = tasksDone(state);
      Object.keys(done).forEach(function (id) { if (done[id]) ctx.done(id); });
    }

    function fmt(n, lang) {
      var s = Number(n.toFixed(1)).toString();
      return lang === 'vi' ? s.replace('.', ',') : s;
    }

    function drawShadow() {
      var hStick = 1.5, sStick = 1.0;
      var hPole = heightFromShadow(hStick, sStick, state.sPole);
      board.appendChild(el('line', { x1: 20, y1: 184, x2: 380, y2: 184, stroke: '#64748b', 'stroke-width': 2.5 }));

      /* Stick triangle on left */
      board.appendChild(el('polygon', { points: '52,184 52,136 84,184', fill: '#dbeafe', stroke: '#1d4ed8', 'stroke-width': 2.5 }));
      board.appendChild(el('path', { d: 'M52,174 h10 v10', fill: 'none', stroke: '#1d4ed8', 'stroke-width': 2 }));
      board.appendChild(svg.biText(42, 162, '1,5', { size: 18, weight: 700, fill: '#1e3a8a', anchor: 'end' }));
      board.appendChild(svg.biText(68, 206, '1 m', { size: 18, weight: 700, fill: '#1e3a8a' }));

      /* Pole triangle on right */
      var px = 18;
      var w = Math.min(180, Math.round(state.sPole * px));
      var ht = Math.min(148, Math.round(hPole * 12));
      var x0 = 180;
      board.appendChild(el('polygon', {
        points: x0 + ',184 ' + x0 + ',' + (184 - ht) + ' ' + (x0 + w) + ',184',
        fill: '#dcfce7', stroke: '#15803d', 'stroke-width': 2.5
      }));
      board.appendChild(el('path', { d: 'M' + x0 + ',174 h10 v10', fill: 'none', stroke: '#15803d', 'stroke-width': 2 }));
      board.appendChild(svg.biText(x0 - 10, 184 - ht / 2, fmt(hPole, 'vi') + ' m', { size: 18, weight: 700, fill: '#14532d', anchor: 'end' }));
      board.appendChild(svg.biText(x0 + w / 2, 206, fmt(state.sPole, 'vi') + ' m', { size: 18, weight: 700, fill: '#14532d' }));

      KL.ui.clear(readout);
      readout.appendChild(bi({
        vi: 'Bóng cột = ' + fmt(state.sPole, 'vi') + ' m ⇒ Chiều cao h = ' + fmt(hPole, 'vi') + ' m',
        en: 'Pole shadow = ' + fmt(state.sPole, 'en') + ' m ⇒ Height h = ' + fmt(hPole, 'en') + ' m'
      }));

      KL.ui.clear(note);
      note.appendChild(bi({
        vi: 'Tia nắng song song tạo hai tam giác vuông có góc nhọn bằng nhau nên đồng dạng.',
        en: 'Parallel sun rays create two right triangles with equal acute angles, so they are similar.'
      }));
    }

    function drawHomo() {
      var O = [42, 118];
      var baseRect = [[132, 88], [192, 88], [192, 138], [132, 138]];
      var scaled = homothety(baseRect, O, state.k);

      /* Rays from O */
      baseRect.forEach(function (p, i) {
        var q = scaled[i];
        var farX = Math.max(p[0], q[0]);
        var farY = farX === p[0] ? p[1] : q[1];
        board.appendChild(el('line', {
          x1: O[0], y1: O[1], x2: farX, y2: farY,
          stroke: '#cbd5e1', 'stroke-width': 1.5, 'stroke-dasharray': '5 4'
        }));
      });

      function poly(pts) {
        return pts.map(function (p) { return p[0] + ',' + p[1]; }).join(' ');
      }

      board.appendChild(el('polygon', { points: poly(baseRect), fill: '#dbeafe', 'fill-opacity': 0.75, stroke: '#1d4ed8', 'stroke-width': 2.5 }));
      board.appendChild(el('polygon', { points: poly(scaled), fill: '#ffedd5', 'fill-opacity': 0.55, stroke: '#c2410c', 'stroke-width': 2.5 }));
      board.appendChild(el('circle', { cx: O[0], cy: O[1], r: 5, fill: '#0f172a' }));
      board.appendChild(svg.biText(O[0], O[1] - 12, 'O', { size: 18, weight: 700, fill: '#0f172a' }));

      KL.ui.clear(readout);
      readout.appendChild(bi({
        vi: 'Tâm phối cảnh O | Tỉ số đồng dạng k = ' + fmt(state.k, 'vi') + (state.k < 1 ? ' (thu nhỏ)' : state.k > 1 ? ' (phóng to)' : ' (giữ nguyên)'),
        en: 'Center O | Scale factor k = ' + fmt(state.k, 'en') + (state.k < 1 ? ' (shrink)' : state.k > 1 ? ' (enlarge)' : ' (same size)')
      }));

      KL.ui.clear(note);
      note.appendChild(bi({
        vi: 'Mọi đoạn nối từ tâm O tới đỉnh hình mới đều bằng k lần khoảng cách tới đỉnh cũ.',
        en: 'Every distance from center O to a new vertex equals k times the original distance.'
      }));
    }

    function draw() {
      KL.ui.clear(board);
      board.appendChild(el('rect', { width: 400, height: 230, rx: 14, fill: '#f8fafc' }));
      if (state.mode === 'shadow') drawShadow(); else drawHomo();
    }

    var modeBtns = [
      { id: 'shadow', vi: 'Đo bóng nắng', en: 'Sun shadow' },
      { id: 'homo', vi: 'Đồng dạng phối cảnh', en: 'Homothety' }
    ].map(function (m) {
      return h('button.wk-btn', {
        type: 'button',
        onclick: function () {
          state.mode = m.id;
          if (m.id === 'homo') state.switchedHomo = true;
          draw();
          checkTasks();
        }
      }, [bi({ vi: m.vi, en: m.en })]);
    });

    var shadowSlider = h('label.wk-group', null, [
      bi({ vi: 'Bóng cột (m)', en: 'Pole shadow (m)' }, 'span', 'wk-label'),
      h('input.wk-range', {
        type: 'range', min: 2, max: 10, step: 1, value: state.sPole,
        oninput: function (e) {
          state.mode = 'shadow';
          state.sPole = Number(e.target.value);
          state.changedShadow = true;
          draw();
          checkTasks();
        }
      })
    ]);

    var kSlider = h('label.wk-group', null, [
      bi({ vi: 'Tỉ số k (phối cảnh)', en: 'Homothety k' }, 'span', 'wk-label'),
      h('input.wk-range', {
        type: 'range', min: 0.5, max: 2, step: 0.25, value: state.k,
        oninput: function (e) {
          state.mode = 'homo';
          state.switchedHomo = true;
          state.k = Number(e.target.value);
          if (state.k < 1) state.triedShrink = true;
          if (state.k > 1) state.triedEnlarge = true;
          draw();
          checkTasks();
        }
      })
    ]);

    host.appendChild(board);
    host.appendChild(h('div.wk-controls', null, modeBtns));
    host.appendChild(h('div.wk-controls', null, [shadowSlider, kSlider]));
    host.appendChild(readout);
    host.appendChild(note);
    draw();
  }

  shadowHomothety.model = {
    heightFromShadow: heightFromShadow,
    isSimilarRight: isSimilarRight,
    homothety: homothety,
    rectSimilar: rectSimilar,
    tasksDone: tasksDone
  };

  KL.registerWidget('m8-similar-right/shadow-homothety', shadowHomothety);
})(typeof window === 'undefined' ? globalThis : window);
