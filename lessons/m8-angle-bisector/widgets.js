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

    /* Controls are built once; draw() only refreshes the picture, the two text lines and the button states, so a slider keeps the drag and the focus. */
    var figBox = h('div');
    var readout = h('div', { class: 'wk-value', 'aria-live': 'polite' });
    var msg = h('div', { class: 'wk-msg', 'aria-live': 'polite' });
    var slider = h('input.wk-range', {
      type: 'range', min: 76, max: 324, step: 4, value: state.ax,
      'aria-label': root.KL.i18n.plain({ vi: 'Kéo đỉnh A sang trái hoặc sang phải', en: 'Move vertex A left or right' }),
      oninput: function (e) { moveTo(Number(e.target.value), false); }
    });
    var buttons = [
      button('Đặt tam giác cân (AB = AC)', 'Set isosceles (AB = AC)', 200),
      button('AB ngắn hơn AC', 'AB shorter than AC', 104),
      button('AB dài hơn AC', 'AB longer than AC', 296)
    ];

    function button(vi, en, x) {
      var el = h('button', {
        type: 'button',
        class: 'wk-btn',
        onclick: function () { slider.value = String(x); moveTo(x, true); }
      }, [bi({ vi: vi, en: en })]);
      return { el: el, x: x };
    }

    /* 'left' and 'right': A really moved that way (or its button was pressed) and AB < AC / AB > AC now holds.
     * 'iso': only the button, because dragging from one side to the other also passes the middle. */
    function moveTo(x, byButton) {
      if (x < 200 && (byButton || x < state.ax)) state.draggedLeft = true;
      if (x > 200 && (byButton || x > state.ax)) state.draggedRight = true;
      if (x === 200 && byButton) state.hitIso = true;
      state.ax = x;
      draw();
      sync();
    }

    /* Equal-angle marks at A: one arc with one tick in each half. */
    function halves(A, D) {
      function dir(P) { return Math.atan2(P.y - A.y, P.x - A.x); }
      function at(t, q) { return (A.x + q * Math.cos(t)).toFixed(1) + ',' + (A.y + q * Math.sin(t)).toFixed(1); }
      function mark(points) { return '<polyline points="' + points.join(' ') + '" fill="none" stroke="#dc2626" stroke-width="2.2"/>'; }
      return [[BASE.B, D], [D, BASE.C]].map(function (s) {
        var a = dir(s[0]), b = dir(s[1]), arc = [];
        for (var i = 0; i <= 8; i++) arc.push(at(a + (b - a) * i / 8, 26));
        return mark(arc) + mark([at((a + b) / 2, 21), at((a + b) / 2, 31)]);
      }).join('');
    }

    function letter(x, y, s, col, anchor) {
      return '<text x="' + x.toFixed(1) + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="21" font-weight="700" fill="' + col + '">' + s + '</text>';
    }

    var ALT = root.KL.i18n.plain({ vi: 'Tam giác ABC, đường phân giác AD và trung điểm M của BC', en: 'Triangle ABC, angle bisector AD and midpoint M of BC' });

    function draw() {
      var A = { x: state.ax, y: state.ay };
      var r = bisectorMetrics(A, BASE.B, BASE.C);
      figBox.innerHTML = '<svg viewBox="0 0 400 234" role="img" aria-label="' + ALT + '" style="width:100%;max-width:440px;display:block;margin:8px auto;background:#f8fafc;border-radius:10px;border:1px solid #cbd5e1">' +
        '<polygon points="' + A.x + ',' + A.y + ' ' + BASE.B.x + ',' + BASE.B.y + ' ' + BASE.C.x + ',' + BASE.C.y + '" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.4"/>' +
        '<line x1="' + A.x + '" y1="' + A.y + '" x2="' + r.D.x.toFixed(1) + '" y2="' + r.D.y.toFixed(1) + '" stroke="#0f766e" stroke-width="3"/>' + halves(A, r.D) +
        '<circle cx="' + r.M.x.toFixed(1) + '" cy="' + r.M.y.toFixed(1) + '" r="3.5" fill="#64748b"/>' +
        '<circle cx="' + r.D.x.toFixed(1) + '" cy="' + r.D.y.toFixed(1) + '" r="4.8" fill="#0f766e"/>' +
        letter(A.x, A.y - 8, 'A', '#0f172a') + letter(BASE.B.x - 8, 188, 'B', '#0f172a', 'end') + letter(BASE.C.x + 8, 188, 'C', '#0f172a', 'start') +
        letter(r.D.x, 202, 'D', '#0f766e') + letter(r.M.x, Math.abs(r.D.x - r.M.x) > 20 ? 202 : 226, 'M', '#64748b') + '</svg>';
      clear(readout);
      readout.appendChild(bi({
        vi: 'AB / AC = ' + fmt(r.abOverAc, true) + ' · DB / DC = ' + fmt(r.dbOverDc, true),
        en: 'AB / AC = ' + fmt(r.abOverAc, false) + ' · DB / DC = ' + fmt(r.dbOverDc, false)
      }));
      clear(msg);
      msg.appendChild(bi(r.isIsosceles ? {
        vi: 'Khi AB = AC (tam giác cân), DB / DC = 1 nên chân phân giác D trùng trung điểm M.',
        en: 'When AB = AC (isosceles), DB / DC = 1, so bisector foot D is at midpoint M.'
      } : r.ab < r.ac ? {
        vi: 'AB ngắn hơn AC nên D lệch về phía B (DB < DC), nhưng luôn giữ DB / DC = AB / AC.',
        en: 'AB is shorter than AC, so D is closer to B (DB < DC), but DB / DC = AB / AC always holds.'
      } : {
        vi: 'AB dài hơn AC nên D lệch về phía C (DB > DC), nhưng luôn giữ DB / DC = AB / AC.',
        en: 'AB is longer than AC, so D is closer to C (DB > DC), but DB / DC = AB / AC always holds.'
      }));
      buttons.forEach(function (b) { b.el.setAttribute('aria-pressed', b.x === state.ax ? 'true' : 'false'); });
    }

    container.appendChild(h('div', { class: 'wk-controls' }, [
      h('span', { class: 'wk-label' }, [bi({ vi: 'Kéo đỉnh A sang trái/phải:', en: 'Move vertex A left/right:' })]), slider
    ]));
    container.appendChild(h('div', { class: 'wk-controls wk-seg' }, buttons.map(function (b) { return b.el; })));
    container.appendChild(figBox);
    container.appendChild(readout);
    container.appendChild(msg);
    draw();
  }

  widget.model = model;
  root.KL.registerWidget('m8-angle-bisector/bisector-drag', widget);
})(typeof window === 'undefined' ? globalThis : window);
