/* Widget for m8-midline: drag vertex A while keeping midpoints D, E and compare with median AM. */
(function (root) {
  'use strict';

  function dist(p, q) {
    return Math.hypot(p.x - q.x, p.y - q.y);
  }

  function midpoint(p, q) {
    return { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 };
  }

  function isParallel(p1, p2, p3, p4) {
    var ux = p2.x - p1.x, uy = p2.y - p1.y;
    var vx = p4.x - p3.x, vy = p4.y - p3.y;
    var scale = Math.hypot(ux, uy) * Math.hypot(vx, vy);
    if (scale < 1e-6) return false;
    return Math.abs(ux * vy - uy * vx) / scale < 1e-3;
  }

  function midlineMetrics(A, B, C) {
    var D = midpoint(A, B);
    var E = midpoint(A, C);
    var M = midpoint(B, C);
    var de = dist(D, E);
    var bc = dist(B, C);
    var am = dist(A, M);
    return {
      D: D,
      E: E,
      M: M,
      de: de,
      bc: bc,
      am: am,
      ratio: de / bc,
      parallel: isParallel(D, E, B, C)
    };
  }

  function tasksDone(state) {
    var done = [];
    if (!state) return done;
    if (state.movedX) done.push('move-x');
    if (state.movedY) done.push('move-y');
    if (state.comparedMedian) done.push('median');
    return done;
  }

  var BASE = {
    B: { x: 56, y: 180 },
    C: { x: 344, y: 180 }
  };

  var model = {
    dist: dist,
    midpoint: midpoint,
    isParallel: isParallel,
    midlineMetrics: midlineMetrics,
    tasksDone: tasksDone,
    BASE: BASE
  };

  function fmt(n, vi) {
    var s = n.toFixed(2);
    return vi ? s.replace('.', ',') : s;
  }

  function widget(container, ctx) {
    var h = root.KL.ui.h;
    var bi = root.KL.ui.bi;
    var clear = root.KL.ui.clear;

    var state = {
      ax: 164,
      ay: 32,
      showMedian: false,
      movedX: false,
      movedY: false,
      comparedMedian: false
    };
    var reported = {};

    function sync() {
      var done = tasksDone(state);
      for (var i = 0; i < done.length; i++) {
        if (!reported[done[i]]) {
          reported[done[i]] = true;
          ctx.done(done[i]);
        }
      }
    }

    /* Controls are built once. Dragging only refreshes the picture and the two text lines, so a slider keeps the drag and the focus. */
    function slider(min, max, step, value, label, oninput) {
      return h('input', { type: 'range', min: min, max: max, step: step, value: value, 'aria-label': root.KL.i18n.plain(label), oninput: oninput });
    }
    var sliderX = slider(74, 326, 6, state.ax, { vi: 'Kéo đỉnh A sang trái/phải', en: 'Move vertex A left/right' }, function (e) {
      state.ax = Number(e.target.value);
      if (Math.abs(state.ax - 164) >= 6) state.movedX = true;
      sync();
      update();
    });
    var sliderY = slider(24, 104, 4, state.ay, { vi: 'Nâng / hạ đỉnh A', en: 'Raise / lower vertex A' }, function (e) {
      state.ay = Number(e.target.value);
      if (Math.abs(state.ay - 32) >= 4) state.movedY = true;
      sync();
      update();
    });
    var medianBtn = h('button', {
      type: 'button',
      class: 'wk-btn',
      onclick: function () {
        state.showMedian = !state.showMedian;
        if (state.showMedian) state.comparedMedian = true;
        sync();
        update();
      }
    }, [bi({ vi: 'Hiện thêm trung tuyến AM (so sánh)', en: 'Show median AM (compare)' })]);
    var figBox = h('div');
    var readout = h('div', { class: 'wk-value' });
    var msg = h('div', { class: 'wk-msg' });

    function say(box, text) {
      clear(box);
      box.appendChild(bi(text));
    }

    function letter(x, y, name, fill, anchor) {
      return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="' + (anchor || 'middle') + '" font-size="21" font-weight="700" fill="' + fill + '">' + name + '</text>';
    }

    /* 28.8 px = 1 cm: BC = 10 cm, DE = 5 cm, AM from 2.6 to 7 cm, none of them an answer of a question. */
    function cm(px, vi) {
      var s = (px / 28.8).toFixed(1);
      return (vi ? s.replace('.', ',') : s) + ' cm';
    }

    function update() {
      var A = { x: state.ax, y: state.ay };
      var r = midlineMetrics(A, BASE.B, BASE.C);
      medianBtn.className = 'wk-btn' + (state.showMedian ? ' is-active' : '');
      medianBtn.setAttribute('aria-pressed', state.showMedian ? 'true' : 'false');

      var medianSvg = state.showMedian
        ? '<line x1="' + A.x + '" y1="' + A.y + '" x2="' + r.M.x + '" y2="' + r.M.y + '" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6 4"/>' +
          '<circle cx="' + r.M.x + '" cy="' + r.M.y + '" r="4" fill="#dc2626"/>' +
          letter(r.M.x, r.M.y + 23, 'M', '#dc2626')
        : '';

      figBox.innerHTML = '<svg viewBox="0 0 400 214" style="width:100%;max-width:440px;display:block;margin:8px auto;background:#f8fafc;border-radius:10px;border:1px solid #cbd5e1">' +
        '<polygon points="' + A.x + ',' + A.y + ' ' + BASE.B.x + ',' + BASE.B.y + ' ' + BASE.C.x + ',' + BASE.C.y + '" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.4"/>' +
        medianSvg +
        '<line x1="' + r.D.x.toFixed(1) + '" y1="' + r.D.y.toFixed(1) + '" x2="' + r.E.x.toFixed(1) + '" y2="' + r.E.y.toFixed(1) + '" stroke="#0f766e" stroke-width="3.2"/>' +
        '<circle cx="' + r.D.x.toFixed(1) + '" cy="' + r.D.y.toFixed(1) + '" r="4.5" fill="#0f766e"/>' +
        '<circle cx="' + r.E.x.toFixed(1) + '" cy="' + r.E.y.toFixed(1) + '" r="4.5" fill="#0f766e"/>' +
        letter(A.x, A.y - 6, 'A', '#0f172a') +
        letter(BASE.B.x - 8, BASE.B.y + 14, 'B', '#0f172a', 'end') +
        letter(BASE.C.x + 8, BASE.C.y + 14, 'C', '#0f172a', 'start') +
        letter(r.D.x - 7, r.D.y - 7, 'D', '#0f766e', 'end') +
        letter(r.E.x + 7, r.E.y - 7, 'E', '#0f766e', 'start') +
        '</svg>';

      say(readout, {
        vi: 'DE = ' + cm(r.de, true) + ' · BC = ' + cm(r.bc, true) + ' · DE / BC = ' + fmt(r.ratio, true) + (state.showMedian ? ' · AM = ' + cm(r.am, true) : ''),
        en: 'DE = ' + cm(r.de, false) + ' · BC = ' + cm(r.bc, false) + ' · DE / BC = ' + fmt(r.ratio, false) + (state.showMedian ? ' · AM = ' + cm(r.am, false) : '')
      });
      say(msg, {
        vi: state.showMedian
          ? 'DE nối hai trung điểm (đường trung bình, luôn // BC và bằng 1/2 BC). AM nối đỉnh với trung điểm (trung tuyến, đổi độ dài khi kéo A).'
          : 'Dù kéo đỉnh A đi đâu, đường trung bình DE vẫn luôn song song BC và bằng đúng 1/2 BC.',
        en: state.showMedian
          ? 'DE joins two midpoints (midline: always // BC and half of BC). AM joins a vertex to a midpoint (median: changes length as A moves).'
          : 'Wherever vertex A moves, midline DE always stays parallel to BC and equals exactly half of BC.'
      });
    }

    clear(container);
    container.appendChild(h('div', { class: 'wk-row' }, [
      h('span', { class: 'wk-label' }, [bi({ vi: 'Kéo đỉnh A sang trái/phải:', en: 'Move vertex A left/right:' })]),
      sliderX
    ]));
    container.appendChild(h('div', { class: 'wk-row' }, [
      h('span', { class: 'wk-label' }, [bi({ vi: 'Nâng / hạ đỉnh A:', en: 'Raise / lower vertex A:' })]),
      sliderY
    ]));
    container.appendChild(h('div', { class: 'wk-row wk-seg' }, [medianBtn]));
    container.appendChild(figBox);
    container.appendChild(readout);
    container.appendChild(msg);
    update();
  }

  widget.model = model;
  root.KL.registerWidget('m8-midline/midline-drag', widget);
})(typeof window === 'undefined' ? globalThis : window);
