/* Widget for m8-parallelogram: explore parallelogram properties, shearing, and recognition signs. */
(function (root) {
  'use strict';

  function dist(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  function midpoint(a, b) {
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  }

  function isParallel(a, b, c, d) {
    var ux = b.x - a.x, uy = b.y - a.y;
    var vx = d.x - c.x, vy = d.y - c.y;
    var cross = Math.abs(ux * vy - uy * vx);
    var scale = Math.hypot(ux, uy) * Math.hypot(vx, vy);
    return scale > 1e-6 && (cross / scale) < 1e-3;
  }

  function signs(pts) {
    var ab = dist(pts[0], pts[1]);
    var bc = dist(pts[1], pts[2]);
    var cd = dist(pts[2], pts[3]);
    var da = dist(pts[3], pts[0]);
    var abParallelDc = isParallel(pts[0], pts[1], pts[3], pts[2]);
    var adParallelBc = isParallel(pts[0], pts[3], pts[1], pts[2]);
    var mAC = midpoint(pts[0], pts[2]);
    var mBD = midpoint(pts[1], pts[3]);
    var diagBisect = dist(mAC, mBD) < 0.8;
    var ac = dist(pts[0], pts[2]);
    var bd = dist(pts[1], pts[3]);

    return {
      bothParallel: abParallelDc && adParallelBc,
      oppSidesEqual: Math.abs(ab - cd) < 0.8 && Math.abs(bc - da) < 0.8,
      onePairParallelAndEqual: (abParallelDc && Math.abs(ab - cd) < 0.8) || (adParallelBc && Math.abs(bc - da) < 0.8),
      diagBisect: diagBisect,
      diagEqual: Math.abs(ac - bd) < 0.8,
      ab: ab,
      bc: bc,
      cd: cd,
      da: da,
      ac: ac,
      bd: bd,
      mAC: mAC,
      mBD: mBD
    };
  }

  function isParallelogram(pts) {
    var s = signs(pts);
    return s.bothParallel && s.oppSidesEqual && s.diagBisect;
  }

  function tasksDone(state) {
    var done = [];
    if (!state) return done;
    if (state.sheared) done.push('shear');
    if (state.checkedTrap) done.push('trap');
    if (state.checkedRect) done.push('rect');
    return done;
  }

  var PRESETS = {
    para: {
      vi: 'Hình bình hành',
      en: 'Parallelogram',
      pts: [{ x: 120, y: 46 }, { x: 290, y: 46 }, { x: 240, y: 146 }, { x: 70, y: 146 }]
    },
    isoTrap: {
      vi: 'Hình thang cân (bẫy)',
      en: 'Isosceles trapezoid (trap)',
      pts: [{ x: 135, y: 46 }, { x: 265, y: 46 }, { x: 315, y: 146 }, { x: 85, y: 146 }]
    },
    kite: {
      vi: 'Tứ giác không song song',
      en: 'Non-parallel quad',
      pts: [{ x: 200, y: 32 }, { x: 295, y: 86 }, { x: 200, y: 164 }, { x: 105, y: 86 }]
    },
    rect: {
      vi: 'Hình bình hành góc vuông',
      en: 'Right-angle parallelogram',
      pts: [{ x: 115, y: 46 }, { x: 285, y: 46 }, { x: 285, y: 146 }, { x: 115, y: 146 }]
    }
  };

  var model = {
    dist: dist,
    midpoint: midpoint,
    signs: signs,
    isParallelogram: isParallelogram,
    PRESETS: PRESETS,
    tasksDone: tasksDone
  };

  function widget(container, ctx) {
    var h = root.KL.ui.h;
    var bi = root.KL.ui.bi;
    var clear = root.KL.ui.clear;

    var state = {
      mode: 'para',
      shear: 0,
      sheared: false,
      checkedTrap: false,
      checkedRect: false
    };
    var emitted = {};

    function currentPts() {
      var base = PRESETS[state.mode].pts;
      if (state.mode !== 'para') {
        return base.map(function (p) { return { x: p.x, y: p.y }; });
      }
      return [
        { x: base[0].x + state.shear, y: base[0].y },
        { x: base[1].x + state.shear, y: base[1].y },
        { x: base[2].x, y: base[2].y },
        { x: base[3].x, y: base[3].y }
      ];
    }

    function sync() {
      var done = tasksDone(state);
      for (var i = 0; i < done.length; i++) {
        if (!emitted[done[i]]) {
          emitted[done[i]] = true;
          ctx.done(done[i]);
        }
      }
    }

    /* Buttons and slider are built once; refresh() only updates what they show, so a drag or the keyboard focus is never cut off. */
    var btns = {};
    var modeRow = h('div', { class: 'wk-seg' }, ['para', 'isoTrap', 'kite', 'rect'].map(function (k) {
      btns[k] = h('button', {
        type: 'button',
        class: 'wk-btn',
        'aria-pressed': 'false',
        onclick: function () {
          state.mode = k;
          state.shear = 0;
          if (k === 'isoTrap') state.checkedTrap = true;
          if (k === 'rect') state.checkedRect = true;
          sync();
          refresh();
        }
      }, [bi({ vi: PRESETS[k].vi, en: PRESETS[k].en })]);
      return btns[k];
    }));

    var slider = h('input', {
      type: 'range',
      class: 'wk-range',
      min: -45,
      max: 45,
      step: 5,
      value: 0,
      'aria-label': 'Kéo lệch cạnh trên AB / Shear top side AB',
      oninput: function (e) {
        if (state.mode !== 'para') return;
        state.shear = Number(e.target.value);
        if (state.shear !== 0) state.sheared = true;
        sync();
        refresh();
      }
    });
    var sliderRow = h('div', { class: 'wk-group', style: 'flex:1 1 100%' }, [
      h('span', { class: 'wk-label' }, [bi({ vi: 'Kéo lệch cạnh trên AB (chỉ với hình bình hành):', en: 'Shear top side AB (parallelogram only):' })]),
      slider
    ]);
    var figBox = h('div');
    var readout = h('div', { class: 'wk-value' });
    var msg = h('div', { class: 'wk-msg' });

    function show(box, text) {
      clear(box);
      box.appendChild(bi(text));
    }

    function letter(p, dx, dy, name) {
      return '<text x="' + (p.x + dx) + '" y="' + (p.y + dy) + '" font-size="21" font-weight="700" fill="#0f172a">' + name + '</text>';
    }

    function refresh() {
      var pts = currentPts();
      var s = signs(pts);
      var ok = isParallelogram(pts);
      var kite = state.mode === 'kite';

      Object.keys(btns).forEach(function (k) { btns[k].setAttribute('aria-pressed', String(state.mode === k)); });
      slider.disabled = state.mode !== 'para';
      if (Number(slider.value) !== state.shear) slider.value = String(state.shear);

      figBox.innerHTML = '<svg viewBox="0 0 400 196" style="width:100%;max-width:440px;display:block;margin:8px auto;background:#f8fafc;border-radius:10px;border:1px solid #cbd5e1">' +
        '<polygon points="' + pts.map(function (p) { return p.x + ',' + p.y; }).join(' ') + '" fill="' + (ok ? '#dbeafe' : '#fef3c7') + '" fill-opacity="0.6" stroke="' + (ok ? '#1d4ed8' : '#b45309') + '" stroke-width="2.5"/>' +
        '<line x1="' + pts[0].x + '" y1="' + pts[0].y + '" x2="' + pts[2].x + '" y2="' + pts[2].y + '" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 3"/>' +
        '<line x1="' + pts[1].x + '" y1="' + pts[1].y + '" x2="' + pts[3].x + '" y2="' + pts[3].y + '" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="5 3"/>' +
        '<circle cx="' + s.mAC.x.toFixed(1) + '" cy="' + s.mAC.y.toFixed(1) + '" r="4.5" fill="#dc2626"/>' +
        '<circle cx="' + s.mBD.x.toFixed(1) + '" cy="' + s.mBD.y.toFixed(1) + '" r="3.2" fill="#0f766e"/>' +
        letter(pts[0], kite ? -26 : -18, kite ? 0 : -6, 'A') + letter(pts[1], 7, -6, 'B') + letter(pts[2], 7, 18, 'C') + letter(pts[3], kite ? -22 : -19, kite ? -6 : 18, 'D') +
        '</svg>';

      var lengths = 'AB = ' + s.ab.toFixed(0) + ', CD = ' + s.cd.toFixed(0) + ' · AD = ' + s.da.toFixed(0) + ', BC = ' + s.bc.toFixed(0) + ' · AC = ' + s.ac.toFixed(0) + ', BD = ' + s.bd.toFixed(0);
      show(readout, { vi: lengths, en: lengths });
      show(msg, {
        vi: (ok ? 'Là hình bình hành: hai trung điểm đường chéo trùng nhau.' : 'Không phải hình bình hành: hai trung điểm đường chéo tách rời.') + (s.diagEqual ? ' Ở hình này AC = BD.' : ' Ở hình này AC ≠ BD.'),
        en: (ok ? 'Parallelogram: both diagonal midpoints coincide.' : 'Not a parallelogram: the diagonal midpoints are apart.') + (s.diagEqual ? ' Here AC = BD.' : ' Here AC ≠ BD.')
      });
    }

    [h('div', { class: 'wk-controls' }, [modeRow, sliderRow]), figBox, readout, msg].forEach(function (el) { container.appendChild(el); });
    refresh();
  }

  widget.model = model;
  root.KL.registerWidget('m8-parallelogram/para-signs', widget);
})(typeof window === 'undefined' ? globalThis : window);
