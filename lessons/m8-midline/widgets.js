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

    function sync() {
      var done = tasksDone(state);
      for (var i = 0; i < done.length; i++) ctx.done(done[i]);
    }

    function render() {
      clear(container);
      var A = { x: state.ax, y: state.ay };
      var r = midlineMetrics(A, BASE.B, BASE.C);

      var rowX = h('div', { class: 'wk-row' }, [
        h('span', { class: 'wk-label' }, [bi({ vi: 'Kéo đỉnh A sang trái/phải:', en: 'Move vertex A left/right:' })]),
        h('input', {
          type: 'range',
          min: 74,
          max: 326,
          step: 6,
          value: state.ax,
          onInput: function (e) {
            state.ax = Number(e.target.value);
            if (Math.abs(state.ax - 164) >= 18) state.movedX = true;
            sync();
            render();
          }
        })
      ]);

      var rowY = h('div', { class: 'wk-row' }, [
        h('span', { class: 'wk-label' }, [bi({ vi: 'Nâng / hạ đỉnh A:', en: 'Raise / lower vertex A:' })]),
        h('input', {
          type: 'range',
          min: 24,
          max: 104,
          step: 4,
          value: state.ay,
          onInput: function (e) {
            state.ay = Number(e.target.value);
            if (Math.abs(state.ay - 32) >= 12) state.movedY = true;
            sync();
            render();
          }
        })
      ]);

      var btnRow = h('div', { class: 'wk-row' }, [
        h('button', {
          type: 'button',
          class: 'wk-btn' + (state.showMedian ? ' is-active' : ''),
          onClick: function () {
            state.showMedian = !state.showMedian;
            if (state.showMedian) state.comparedMedian = true;
            sync();
            render();
          }
        }, [bi({
          vi: state.showMedian ? 'Ẩn đường trung tuyến AM' : 'Hiện thêm trung tuyến AM (so sánh)',
          en: state.showMedian ? 'Hide median AM' : 'Show median AM (compare)'
        })])
      ]);

      var medianSvg = state.showMedian
        ? '<line x1="' + A.x + '" y1="' + A.y + '" x2="' + r.M.x + '" y2="' + r.M.y + '" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6 4"/>' +
          '<circle cx="' + r.M.x + '" cy="' + r.M.y + '" r="4" fill="#dc2626"/>' +
          '<text x="' + (r.M.x - 6) + '" y="' + (r.M.y + 20) + '" font-size="18" font-weight="700" fill="#dc2626">M</text>'
        : '';

      var svgHtml = '<svg viewBox="0 0 400 208" style="width:100%;max-width:440px;display:block;margin:8px auto;background:#f8fafc;border-radius:10px;border:1px solid #cbd5e1">' +
        '<polygon points="' + A.x + ',' + A.y + ' ' + BASE.B.x + ',' + BASE.B.y + ' ' + BASE.C.x + ',' + BASE.C.y + '" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.4"/>' +
        medianSvg +
        '<line x1="' + r.D.x.toFixed(1) + '" y1="' + r.D.y.toFixed(1) + '" x2="' + r.E.x.toFixed(1) + '" y2="' + r.E.y.toFixed(1) + '" stroke="#0f766e" stroke-width="3.2"/>' +
        '<circle cx="' + r.D.x.toFixed(1) + '" cy="' + r.D.y.toFixed(1) + '" r="4.5" fill="#0f766e"/>' +
        '<circle cx="' + r.E.x.toFixed(1) + '" cy="' + r.E.y.toFixed(1) + '" r="4.5" fill="#0f766e"/>' +
        '<text x="' + (A.x - 6) + '" y="' + (A.y - 6) + '" font-size="18" font-weight="700" fill="#0f172a">A</text>' +
        '<text x="' + (BASE.B.x - 20) + '" y="' + (BASE.B.y + 18) + '" font-size="18" font-weight="700" fill="#0f172a">B</text>' +
        '<text x="' + (BASE.C.x + 8) + '" y="' + (BASE.C.y + 18) + '" font-size="18" font-weight="700" fill="#0f172a">C</text>' +
        '<text x="' + (r.D.x - 24) + '" y="' + (r.D.y + 6) + '" font-size="18" font-weight="700" fill="#0f766e">D</text>' +
        '<text x="' + (r.E.x + 10) + '" y="' + (r.E.y + 6) + '" font-size="18" font-weight="700" fill="#0f766e">E</text>' +
        '</svg>';
      var figBox = h('div');
      figBox.innerHTML = svgHtml;

      var readout = h('div', { class: 'wk-value' }, [
        bi({
          vi: 'DE = ' + (r.de / 12).toFixed(1).replace('.', ',') + ' cm · BC = ' + (r.bc / 12).toFixed(1).replace('.', ',') + ' cm · DE / BC = ' + fmt(r.ratio, true) + (state.showMedian ? ' · AM = ' + (r.am / 12).toFixed(1).replace('.', ',') + ' cm' : ''),
          en: 'DE = ' + (r.de / 12).toFixed(1) + ' cm · BC = ' + (r.bc / 12).toFixed(1) + ' cm · DE / BC = ' + fmt(r.ratio, false) + (state.showMedian ? ' · AM = ' + (r.am / 12).toFixed(1) + ' cm' : '')
        })
      ]);

      var msg = h('div', { class: 'wk-msg' }, [
        bi({
          vi: state.showMedian
            ? 'DE nối hai trung điểm (đường trung bình, luôn // BC và bằng 1/2 BC). AM nối đỉnh với trung điểm (trung tuyến, đổi độ dài khi kéo A).'
            : 'Dù kéo đỉnh A đi đâu, đường trung bình DE vẫn luôn song song BC và bằng đúng 1/2 BC.',
          en: state.showMedian
            ? 'DE joins two midpoints (midline: always // BC and half of BC). AM joins a vertex to a midpoint (median: changes length as A moves).'
            : 'Wherever vertex A moves, midline DE always stays parallel to BC and equals exactly half of BC.'
        })
      ]);

      container.appendChild(rowX);
      container.appendChild(rowY);
      container.appendChild(btnRow);
      container.appendChild(figBox);
      container.appendChild(readout);
      container.appendChild(msg);
    }

    render();
  }

  widget.model = model;
  root.KL.registerWidget('m8-midline/midline-drag', widget);
})(typeof window === 'undefined' ? globalThis : window);
