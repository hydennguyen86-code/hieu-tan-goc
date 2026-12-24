/* Widget for m8-thales: slide a parallel line DE across triangle ABC and compare ratios. */
(function (root) {
  'use strict';

  function dist(p, q) {
    return Math.hypot(p.x - q.x, p.y - q.y);
  }

  function pointOn(p, q, t) {
    return {
      x: p.x + (q.x - p.x) * t,
      y: p.y + (q.y - p.y) * t
    };
  }

  function isParallel(p1, p2, p3, p4) {
    var ux = p2.x - p1.x, uy = p2.y - p1.y;
    var vx = p4.x - p3.x, vy = p4.y - p3.y;
    var scale = Math.hypot(ux, uy) * Math.hypot(vx, vy);
    if (scale < 1e-6) return false;
    return Math.abs(ux * vy - uy * vx) / scale < 1e-3;
  }

  function ratios(A, B, C, t1, t2) {
    var k2 = typeof t2 === 'number' ? t2 : t1;
    var D = pointOn(A, B, t1);
    var E = pointOn(A, C, k2);
    var ad = dist(A, D), db = dist(D, B), ab = dist(A, B);
    var ae = dist(A, E), ec = dist(E, C), ac = dist(A, C);
    var de = dist(D, E), bc = dist(B, C);
    return {
      D: D,
      E: E,
      ad: ad,
      db: db,
      ab: ab,
      ae: ae,
      ec: ec,
      ac: ac,
      de: de,
      bc: bc,
      adOverAb: ad / ab,
      aeOverAc: ae / ac,
      adOverDb: db > 1e-6 ? ad / db : Infinity,
      aeOverEc: ec > 1e-6 ? ae / ec : Infinity,
      dbOverAb: db / ab,
      ecOverAc: ec / ac,
      deOverBc: de / bc,
      parallel: isParallel(D, E, B, C)
    };
  }

  function tasksDone(state) {
    var done = [];
    if (!state) return done;
    if (state.slid) done.push('slide');
    if (state.tilted) done.push('tilt');
    if (state.hitForty) done.push('ratio');
    return done;
  }

  var TRI = {
    A: { x: 170, y: 26 },
    B: { x: 56, y: 184 },
    C: { x: 344, y: 184 }
  };

  var model = {
    dist: dist,
    pointOn: pointOn,
    isParallel: isParallel,
    ratios: ratios,
    tasksDone: tasksDone,
    TRI: TRI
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
      t: 0.5,
      tilt: 0,
      slid: false,
      tilted: false,
      hitForty: false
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

    function flat() {
      return Math.abs(state.tilt) < 0.001;
    }

    /* Controls are built once. Dragging only refreshes the picture and the two text lines, so the slider keeps the drag and the focus. */
    var slider = h('input', {
      type: 'range',
      min: 25,
      max: 75,
      step: 5,
      value: Math.round(state.t * 100),
      'aria-label': root.KL.i18n.plain({ vi: 'Vị trí D trên AB', en: 'Position of D on AB' }),
      oninput: function (e) {
        state.t = Number(e.target.value) / 100;
        if (flat()) {
          if (Math.abs(state.t - 0.5) > 0.01) state.slid = true;
          if (Math.abs(state.t - 0.4) < 0.01) state.hitForty = true;
        }
        sync();
        update();
      }
    });
    var keepBtn = h('button', {
      type: 'button',
      class: 'wk-btn',
      onclick: function () {
        state.tilt = 0;
        update();
      }
    }, [bi({ vi: 'Giữ DE // BC', en: 'Keep DE // BC' })]);
    var tiltBtn = h('button', {
      type: 'button',
      class: 'wk-btn',
      onclick: function () {
        state.tilt = state.t > 0.65 ? -0.18 : 0.18;
        state.tilted = true;
        sync();
        update();
      }
    }, [bi({ vi: 'Làm nghiêng DE (không song song)', en: 'Tilt DE (not parallel)' })]);
    var figBox = h('div');
    var readout = h('div', { class: 'wk-value' });
    var msg = h('div', { class: 'wk-msg' });

    function mark(btn, on) {
      btn.className = 'wk-btn' + (on ? ' is-active' : '');
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    }

    function say(box, text) {
      clear(box);
      box.appendChild(bi(text));
    }

    function letter(x, y, name, fill, anchor) {
      return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="' + (anchor || 'middle') + '" font-size="21" font-weight="700" fill="' + fill + '">' + name + '</text>';
    }

    function update() {
      var t2 = Math.max(0.2, Math.min(0.85, state.t + state.tilt));
      var r = ratios(TRI.A, TRI.B, TRI.C, state.t, t2);
      mark(keepBtn, flat());
      mark(tiltBtn, !flat());

      var strokeCol = r.parallel ? '#0f766e' : '#dc2626';
      var fillCol = r.parallel ? '#ccfbf1' : '#fee2e2';
      figBox.innerHTML = '<svg viewBox="0 0 400 214" style="width:100%;max-width:440px;display:block;margin:8px auto;background:#f8fafc;border-radius:10px;border:1px solid #cbd5e1">' +
        '<polygon points="' + TRI.A.x + ',' + TRI.A.y + ' ' + TRI.B.x + ',' + TRI.B.y + ' ' + TRI.C.x + ',' + TRI.C.y + '" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.4"/>' +
        '<polygon points="' + TRI.A.x + ',' + TRI.A.y + ' ' + r.D.x.toFixed(1) + ',' + r.D.y.toFixed(1) + ' ' + r.E.x.toFixed(1) + ',' + r.E.y.toFixed(1) + '" fill="' + fillCol + '" fill-opacity="0.7" stroke="none"/>' +
        '<line x1="' + r.D.x.toFixed(1) + '" y1="' + r.D.y.toFixed(1) + '" x2="' + r.E.x.toFixed(1) + '" y2="' + r.E.y.toFixed(1) + '" stroke="' + strokeCol + '" stroke-width="3"/>' +
        '<circle cx="' + r.D.x.toFixed(1) + '" cy="' + r.D.y.toFixed(1) + '" r="4.5" fill="' + strokeCol + '"/>' +
        '<circle cx="' + r.E.x.toFixed(1) + '" cy="' + r.E.y.toFixed(1) + '" r="4.5" fill="' + strokeCol + '"/>' +
        letter(TRI.A.x, TRI.A.y - 7, 'A', '#0f172a') +
        letter(TRI.B.x - 8, TRI.B.y + 14, 'B', '#0f172a', 'end') +
        letter(TRI.C.x + 8, TRI.C.y + 14, 'C', '#0f172a', 'start') +
        letter(r.D.x - 8, r.D.y - 5, 'D', strokeCol, 'end') +
        letter(r.E.x + 8, r.E.y - 5, 'E', strokeCol, 'start') +
        '</svg>';

      say(readout, {
        vi: 'AD / AB = ' + fmt(r.adOverAb, true) + ' · AE / AC = ' + fmt(r.aeOverAc, true) + ' · AD / DB = ' + fmt(r.adOverDb, true) + ' · AE / EC = ' + fmt(r.aeOverEc, true),
        en: 'AD / AB = ' + fmt(r.adOverAb, false) + ' · AE / AC = ' + fmt(r.aeOverAc, false) + ' · AD / DB = ' + fmt(r.adOverDb, false) + ' · AE / EC = ' + fmt(r.aeOverEc, false)
      });
      say(msg, {
        vi: r.parallel
          ? 'DE // BC: các tỉ số tương ứng bằng nhau, và DE / BC = ' + fmt(r.deOverBc, true) + '.'
          : 'DE không song song BC: AD / AB = ' + fmt(r.adOverAb, true) + ' còn AE / AC = ' + fmt(r.aeOverAc, true) + ', hai tỉ số khác nhau.',
        en: r.parallel
          ? 'DE // BC: matching ratios are equal, and DE / BC = ' + fmt(r.deOverBc, false) + '.'
          : 'DE is not parallel to BC: AD / AB = ' + fmt(r.adOverAb, false) + ' but AE / AC = ' + fmt(r.aeOverAc, false) + ', so the ratios differ.'
      });
    }

    clear(container);
    container.appendChild(h('div', { class: 'wk-row' }, [
      h('span', { class: 'wk-label' }, [bi({ vi: 'Vị trí D trên AB:', en: 'Position of D on AB:' })]),
      slider
    ]));
    container.appendChild(h('div', { class: 'wk-row wk-seg' }, [keepBtn, tiltBtn]));
    container.appendChild(figBox);
    container.appendChild(readout);
    container.appendChild(msg);
    update();
  }

  widget.model = model;
  root.KL.registerWidget('m8-thales/thales-slider', widget);
})(typeof window === 'undefined' ? globalThis : window);
