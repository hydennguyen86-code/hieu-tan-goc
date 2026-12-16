/* Widget for m8-angle-bisector: drag vertex A and compare DB/DC with AB/AC. */
(function (root) {
  'use strict';

  function dist(p, q) {
    return Math.hypot(p.x - q.x, p.y - q.y);
  }

  function bisectorPoint(A, B, C) {
    var ab = dist(A, B);
    var ac = dist(A, C);
    var sum = ab + ac;
    if (sum < 1e-6) return { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 };
    return {
      x: (ac * B.x + ab * C.x) / sum,
      y: (ac * B.y + ab * C.y) / sum
    };
  }

  function bisectorMetrics(A, B, C) {
    var D = bisectorPoint(A, B, C);
    var M = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 };
    var ab = dist(A, B);
    var ac = dist(A, C);
    var db = dist(D, B);
    var dc = dist(D, C);
    return {
      D: D,
      M: M,
      ab: ab,
      ac: ac,
      db: db,
      dc: dc,
      abOverAc: ab / ac,
      dbOverDc: db / dc,
      isIsosceles: Math.abs(ab - ac) < 1.5
    };
  }

  function tasksDone(state) {
    var done = [];
    if (!state) return done;
    if (state.draggedLeft) done.push('left');
    if (state.hitIso) done.push('iso');
    if (state.draggedRight) done.push('right');
    return done;
  }

  var BASE = {
    B: { x: 56, y: 180 },
    C: { x: 344, y: 180 }
  };

  var model = {
    dist: dist,
    bisectorPoint: bisectorPoint,
    bisectorMetrics: bisectorMetrics,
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
      ax: 136,
      ay: 34,
      draggedLeft: false,
      hitIso: false,
      draggedRight: false
    };

    function sync() {
      var done = tasksDone(state);
      for (var i = 0; i < done.length; i++) ctx.done(done[i]);
    }

    function render() {
      clear(container);
      var A = { x: state.ax, y: state.ay };
      var r = bisectorMetrics(A, BASE.B, BASE.C);

      var rowX = h('div', { class: 'wk-row' }, [
        h('span', { class: 'wk-label' }, [bi({ vi: 'Kéo đỉnh A sang trái/phải:', en: 'Move vertex A left/right:' })]),
        h('input', {
          type: 'range',
          min: 76,
          max: 324,
          step: 4,
          value: state.ax,
          onInput: function (e) {
            state.ax = Number(e.target.value);
            if (state.ax <= 120) state.draggedLeft = true;
            if (state.ax >= 270) state.draggedRight = true;
            if (Math.abs(state.ax - 200) <= 2) state.hitIso = true;
            sync();
            render();
          }
        })
      ]);

      var btnRow = h('div', { class: 'wk-row' }, [
        h('button', {
          type: 'button',
          class: 'wk-btn' + (r.isIsosceles ? ' is-active' : ''),
          onClick: function () {
            state.ax = 200;
            state.hitIso = true;
            sync();
            render();
          }
        }, [bi({ vi: 'Đặt tam giác cân (AB = AC)', en: 'Set isosceles (AB = AC)' })]),
        h('button', {
          type: 'button',
          class: 'wk-btn',
          onClick: function () {
            state.ax = 104;
            state.draggedLeft = true;
            sync();
            render();
          }
        }, [bi({ vi: 'AB ngắn hơn AC', en: 'AB shorter than AC' })]),
        h('button', {
          type: 'button',
          class: 'wk-btn',
          onClick: function () {
            state.ax = 296;
            state.draggedRight = true;
            sync();
            render();
          }
        }, [bi({ vi: 'AB dài hơn AC', en: 'AB longer than AC' })])
      ]);

      var svgHtml = '<svg viewBox="0 0 400 208" style="width:100%;max-width:440px;display:block;margin:8px auto;background:#f8fafc;border-radius:10px;border:1px solid #cbd5e1">' +
        '<polygon points="' + A.x + ',' + A.y + ' ' + BASE.B.x + ',' + BASE.B.y + ' ' + BASE.C.x + ',' + BASE.C.y + '" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.4"/>' +
        '<line x1="' + A.x + '" y1="' + A.y + '" x2="' + r.D.x.toFixed(1) + '" y2="' + r.D.y.toFixed(1) + '" stroke="#0f766e" stroke-width="3"/>' +
        '<circle cx="' + r.M.x.toFixed(1) + '" cy="' + r.M.y.toFixed(1) + '" r="3.5" fill="#94a3b8"/>' +
        '<circle cx="' + r.D.x.toFixed(1) + '" cy="' + r.D.y.toFixed(1) + '" r="4.8" fill="#0f766e"/>' +
        '<text x="' + (A.x - 6) + '" y="' + (A.y - 6) + '" font-size="18" font-weight="700" fill="#0f172a">A</text>' +
        '<text x="' + (BASE.B.x - 20) + '" y="' + (BASE.B.y + 18) + '" font-size="18" font-weight="700" fill="#0f172a">B</text>' +
        '<text x="' + (BASE.C.x + 8) + '" y="' + (BASE.C.y + 18) + '" font-size="18" font-weight="700" fill="#0f172a">C</text>' +
        '<text x="' + (r.D.x - 6) + '" y="' + (r.D.y + 22) + '" font-size="18" font-weight="700" fill="#0f766e">D</text>' +
        '</svg>';
      var figBox = h('div');
      figBox.innerHTML = svgHtml;

      var readout = h('div', { class: 'wk-value' }, [
        bi({
          vi: 'AB / AC = ' + fmt(r.abOverAc, true) + ' · DB / DC = ' + fmt(r.dbOverDc, true),
          en: 'AB / AC = ' + fmt(r.abOverAc, false) + ' · DB / DC = ' + fmt(r.dbOverDc, false)
        })
      ]);

      var msg = h('div', { class: 'wk-msg' }, [
        bi({
          vi: r.isIsosceles
            ? 'Khi AB = AC (tam giác cân), DB / DC = 1 nên chân phân giác D trùng trung điểm M (chấm xám).'
            : (r.ab < r.ac
              ? 'AB ngắn hơn AC nên D lệch về phía B (DB < DC), nhưng luôn giữ DB / DC = AB / AC.'
              : 'AB dài hơn AC nên D lệch về phía C (DB > DC), nhưng luôn giữ DB / DC = AB / AC.'),
          en: r.isIsosceles
            ? 'When AB = AC (isosceles), DB / DC = 1 so bisector foot D coincides with midpoint M (gray dot).'
            : (r.ab < r.ac
              ? 'AB is shorter than AC so D shifts toward B (DB < DC), always keeping DB / DC = AB / AC.'
              : 'AB is longer than AC so D shifts toward C (DB > DC), always keeping DB / DC = AB / AC.')
        })
      ]);

      container.appendChild(rowX);
      container.appendChild(btnRow);
      container.appendChild(figBox);
      container.appendChild(readout);
      container.appendChild(msg);
    }

    render();
  }

  widget.model = model;
  root.KL.registerWidget('m8-angle-bisector/bisector-drag', widget);
})(typeof window === 'undefined' ? globalThis : window);
