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
      sPole: 4,
      k: 1,
      changedShadow: false,
      switchedHomo: false,
      triedShrink: false,
      triedEnlarge: false
    };
    var reported = {};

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
      Object.keys(done).forEach(function (id) {
        if (done[id] && !reported[id]) {
          reported[id] = true;
          ctx.done(id);
        }
      });
    }

    function fmt(n, lang) {
      var s = String(+n.toFixed(2));
      return lang === 'vi' ? s.replace('.', ',') : s;
    }

    function drawShadow() {
      var hStick = 1.2, sStick = 1.0;
      var hPole = heightFromShadow(hStick, sStick, state.sPole);
      board.appendChild(el('line', { x1: 20, y1: 184, x2: 380, y2: 184, stroke: '#64748b', 'stroke-width': 2.5 }));

      board.appendChild(el('polygon', { points: '76,184 76,166 91,184', fill: '#dbeafe', stroke: '#1d4ed8', 'stroke-width': 2.5 }));
      board.appendChild(svg.biText(68, 154, { vi: '1,2 m', en: '1.2 m' }, { size: 23, weight: 700, fill: '#1e3a8a', anchor: 'end' }));
      board.appendChild(svg.biText(84, 208, '1 m', { size: 21, weight: 700, fill: '#1e3a8a' }));

      var px = 15; /* 15 px = 1 m cho cả cọc, cột và hai bóng */
      var w = state.sPole * px;
      var ht = hPole * px;
      var x0 = 180;
      board.appendChild(el('polygon', {
        points: x0 + ',184 ' + x0 + ',' + (184 - ht) + ' ' + (x0 + w) + ',184',
        fill: '#dcfce7', stroke: '#15803d', 'stroke-width': 2.5
      }));
      board.appendChild(el('path', { d: 'M' + x0 + ',174 h10 v10', fill: 'none', stroke: '#15803d', 'stroke-width': 2 }));
      board.appendChild(svg.biText(x0 - 10, Math.min(154, 184 - ht / 2), { vi: fmt(hPole, 'vi') + ' m', en: fmt(hPole, 'en') + ' m' }, { size: 23, weight: 700, fill: '#14532d', anchor: 'end' }));
      board.appendChild(svg.biText(x0 + w / 2, 208, state.sPole + ' m', { size: 21, weight: 700, fill: '#14532d' }));

      KL.ui.clear(readout);
      readout.appendChild(bi({
        vi: 'Bóng cột = ' + fmt(state.sPole, 'vi') + ' m ⇒ Chiều cao h = ' + fmt(hPole, 'vi') + ' m',
        en: 'Pole shadow = ' + fmt(state.sPole, 'en') + ' m ⇒ Height h = ' + fmt(hPole, 'en') + ' m'
      }));

      KL.ui.clear(note);
      note.appendChild(bi({
        vi: 'Cùng một lúc, cọc và cột thẳng đứng trên đất phẳng: tia nắng song song tạo hai tam giác vuông có góc nhọn bằng nhau nên đồng dạng.',
        en: 'At the same moment, with an upright stick and pole on level ground, parallel sun rays make two right triangles with equal acute angles, so they are similar.'
      }));
    }

    function drawHomo() {
      var O = [42, 118];
      var baseRect = [[132, 88], [192, 88], [192, 138], [132, 138]];
      var scaled = homothety(baseRect, O, state.k);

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
      board.appendChild(svg.biText(O[0], O[1] - 12, 'O', { size: 21, weight: 700, fill: '#0f172a' }));

      KL.ui.clear(readout);
      readout.appendChild(bi({
        vi: 'Tâm phối cảnh O | Tỉ số đồng dạng k = ' + fmt(state.k, 'vi') + (state.k < 1 ? ' (thu nhỏ)' : state.k > 1 ? ' (phóng to)' : ' (giữ nguyên)'),
        en: 'Center O | Scale factor k = ' + fmt(state.k, 'en') + (state.k < 1 ? ' (shrink)' : state.k > 1 ? ' (enlarge)' : ' (same size)')
      }));

      KL.ui.clear(note);
      note.appendChild(bi({
        vi: 'Khoảng cách từ tâm O tới mỗi đỉnh của hình mới (màu cam) bằng k lần khoảng cách từ O tới đỉnh cũ (màu xanh dương).',
        en: 'The distance from center O to each vertex of the new figure (orange) is k times the distance from O to the old vertex (blue).'
      }));
    }

    function draw() {
      KL.ui.clear(board);
      board.appendChild(el('rect', { width: 400, height: 230, rx: 14, fill: '#f8fafc' }));
      if (state.mode === 'shadow') drawShadow(); else drawHomo();
      modeBtns.forEach(function (b) { b.el.setAttribute('aria-pressed', b.id === state.mode ? 'true' : 'false'); });
    }

    /* Controls are built once; a drag only redraws the board and the two text lines, so the slider keeps the drag and the focus. */
    var modeBtns = [
      { id: 'shadow', vi: 'Đo bóng nắng', en: 'Sun shadow' },
      { id: 'homo', vi: 'Đồng dạng phối cảnh', en: 'Homothety' }
    ].map(function (m) {
      var b = h('button.wk-btn', {
        type: 'button',
        onclick: function () { setMode(m.id); draw(); checkTasks(); }
      }, [bi({ vi: m.vi, en: m.en })]);
      return { id: m.id, el: b };
    });

    function setMode(id) {
      if (id === 'homo' && state.mode !== 'homo') state.switchedHomo = true;
      state.mode = id;
    }

    function slider(label, min, max, step, value, onmove) {
      return h('label.wk-group', null, [
        bi(label, 'span', 'wk-label'),
        h('input.wk-range', {
          type: 'range', 'aria-label': KL.i18n.plain(label), min: min, max: max, step: step, value: value,
          oninput: function (e) { onmove(Number(e.target.value)); draw(); checkTasks(); }
        })
      ]);
    }

    /* Pole shadow 2–8 m with a 1.2 m stick: no place shows a result or the data of a later question. */
    var shadowSlider = slider({ vi: 'Bóng cột (m)', en: 'Pole shadow (m)' }, 2, 8, 1, state.sPole, function (v) {
      setMode('shadow');
      if (v !== state.sPole) state.changedShadow = true;
      state.sPole = v;
    });
    /* k starts at 1, so "k < 1" and "k > 1" both need a real move. */
    var kSlider = slider({ vi: 'Tỉ số k (phối cảnh)', en: 'Scale factor k (homothety)' }, 0.5, 2, 0.25, state.k, function (v) {
      setMode('homo');
      state.k = v;
      if (v < 1) state.triedShrink = true;
      if (v > 1) state.triedEnlarge = true;
    });

    host.appendChild(board);
    host.appendChild(h('div.wk-controls.wk-seg', { role: 'group', 'aria-label': KL.i18n.plain({ vi: 'Chế độ xem', en: 'View' }) }, modeBtns.map(function (b) { return b.el; })));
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
