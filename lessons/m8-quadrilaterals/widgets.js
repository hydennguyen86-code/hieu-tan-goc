/* Widget for m8-quadrilaterals: explore 360-degree angle sum and isosceles trapezoid properties. */
(function (root) {
  'use strict';

  function dist(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  function angleAt(prev, curr, next) {
    var ux = prev.x - curr.x, uy = prev.y - curr.y;
    var vx = next.x - curr.x, vy = next.y - curr.y;
    var dot = ux * vx + uy * vy;
    var mag = Math.hypot(ux, uy) * Math.hypot(vx, vy);
    if (mag < 1e-9) return 0;
    var c = Math.max(-1, Math.min(1, dot / mag));
    return Math.acos(c) * 180 / Math.PI;
  }

  function angles(pts) {
    return [
      angleAt(pts[3], pts[0], pts[1]),
      angleAt(pts[0], pts[1], pts[2]),
      angleAt(pts[1], pts[2], pts[3]),
      angleAt(pts[2], pts[3], pts[0])
    ];
  }

  function angleSum(pts) {
    var a = angles(pts);
    return a[0] + a[1] + a[2] + a[3];
  }

  function isParallel(a, b, c, d) {
    var ux = b.x - a.x, uy = b.y - a.y;
    var vx = d.x - c.x, vy = d.y - c.y;
    var cross = Math.abs(ux * vy - uy * vx);
    var scale = Math.hypot(ux, uy) * Math.hypot(vx, vy);
    return scale > 1e-6 && (cross / scale) < 1e-3;
  }

  function isIsoTrapezoid(pts) {
    var abdc = isParallel(pts[0], pts[1], pts[3], pts[2]);
    var adbc = isParallel(pts[0], pts[3], pts[1], pts[2]);
    var ang = angles(pts);
    if (abdc && Math.abs(ang[3] - ang[2]) < 0.6 && Math.abs(ang[0] - ang[1]) < 0.6) {
      return true;
    }
    if (adbc && Math.abs(ang[0] - ang[3]) < 0.6 && Math.abs(ang[1] - ang[2]) < 0.6) {
      return true;
    }
    return false;
  }

  function tasksDone(state) {
    var done = [];
    if (!state) return done;
    if (state.movedGeneral) done.push('sum360');
    if (state.checkedIso) done.push('iso');
    if (state.checkedCounter) done.push('counter');
    return done;
  }

  var PRESETS = {
    general: {
      vi: 'Tứ giác bất kì',
      en: 'General quad',
      /* chosen so that the four whole-degree readings add up to exactly 360 at every slider position */
      pts: [{ x: 108, y: 50 }, { x: 278, y: 66 }, { x: 325, y: 174 }, { x: 70, y: 162 }]
    },
    iso: {
      vi: 'Hình thang cân',
      en: 'Isosceles trapezoid',
      pts: [{ x: 135, y: 50 }, { x: 265, y: 50 }, { x: 325, y: 170 }, { x: 75, y: 170 }]
    },
    counter: {
      vi: 'Hình bình hành (cạnh bên bằng nhau)',
      en: 'Parallelogram (equal legs)',
      pts: [{ x: 130, y: 50 }, { x: 310, y: 50 }, { x: 260, y: 170 }, { x: 80, y: 170 }]
    }
  };

  var model = {
    dist: dist,
    angles: angles,
    angleSum: angleSum,
    isIsoTrapezoid: isIsoTrapezoid,
    PRESETS: PRESETS,
    tasksDone: tasksDone
  };

  function widget(container, ctx) {
    var h = root.KL.ui.h;
    var bi = root.KL.ui.bi;
    var clear = root.KL.ui.clear;

    var state = {
      mode: 'general',
      shiftX: 0,
      movedGeneral: false,
      checkedIso: false,
      checkedCounter: false
    };
    var emitted = {};

    function currentPts() {
      var base = PRESETS[state.mode].pts;
      return base.map(function (p, i) {
        return i === 1 ? { x: p.x + state.shiftX, y: p.y } : { x: p.x, y: p.y };
      });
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
    var modeRow = h('div', { class: 'wk-seg' }, ['general', 'iso', 'counter'].map(function (k) {
      btns[k] = h('button', {
        type: 'button',
        class: 'wk-btn',
        'aria-pressed': 'false',
        onclick: function () {
          state.mode = k;
          state.shiftX = 0;
          if (k === 'iso') state.checkedIso = true;
          if (k === 'counter') state.checkedCounter = true;
          sync();
          refresh();
        }
      }, [bi({ vi: PRESETS[k].vi, en: PRESETS[k].en })]);
      return btns[k];
    }));

    var slider = h('input', {
      type: 'range',
      class: 'wk-range',
      min: -40,
      max: 40,
      step: 5,
      value: 0,
      'aria-label': 'Dịch đỉnh B / Shift vertex B',
      oninput: function (e) {
        if (state.mode !== 'general') return;
        state.shiftX = Number(e.target.value);
        if (state.shiftX !== 0) state.movedGeneral = true;
        sync();
        refresh();
      }
    });
    var sliderRow = h('div', { class: 'wk-group', style: 'flex:1 1 100%' }, [
      h('span', { class: 'wk-label' }, [bi({ vi: 'Dịch đỉnh B (chỉ với tứ giác bất kì):', en: 'Shift vertex B (general quad only):' })]),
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
      var ang = angles(pts).map(Math.round);
      var sum = Math.round(angleSum(pts));
      var len = [dist(pts[0], pts[3]), dist(pts[1], pts[2]), dist(pts[0], pts[2]), dist(pts[1], pts[3])].map(function (d) { return d.toFixed(1); });

      Object.keys(btns).forEach(function (k) { btns[k].setAttribute('aria-pressed', String(state.mode === k)); });
      slider.disabled = state.mode !== 'general';
      if (Number(slider.value) !== state.shiftX) slider.value = String(state.shiftX);

      figBox.innerHTML = '<svg viewBox="0 0 400 210" style="width:100%;max-width:440px;display:block;margin:8px auto;background:#f8fafc;border-radius:10px;border:1px solid #cbd5e1">' +
        '<polygon points="' + pts.map(function (p) { return p.x + ',' + p.y; }).join(' ') + '" fill="#dbeafe" fill-opacity="0.55" stroke="#1d4ed8" stroke-width="2.5"/>' +
        '<line x1="' + pts[0].x + '" y1="' + pts[0].y + '" x2="' + pts[2].x + '" y2="' + pts[2].y + '" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 3"/>' +
        '<line x1="' + pts[1].x + '" y1="' + pts[1].y + '" x2="' + pts[3].x + '" y2="' + pts[3].y + '" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="5 3"/>' +
        letter(pts[0], -18, -6, 'A') + letter(pts[1], 8, -6, 'B') + letter(pts[2], 8, 20, 'C') + letter(pts[3], -20, 20, 'D') +
        '</svg>';

      show(readout, {
        vi: 'Â = ' + ang[0] + '°, B̂ = ' + ang[1] + '°, Ĉ = ' + ang[2] + '°, D̂ = ' + ang[3] + '° · Tổng = ' + sum + '°',
        en: '∠A = ' + ang[0] + '°, ∠B = ' + ang[1] + '°, ∠C = ' + ang[2] + '°, ∠D = ' + ang[3] + '° · Sum = ' + sum + '°'
      });

      var note = {
        general: {
          vi: 'Tứ giác lồi bất kì: tổng bốn góc luôn bằng 360°.',
          en: 'Any convex quadrilateral: the four angles always sum to 360°.'
        },
        iso: {
          vi: 'Hình thang cân: hai góc kề đáy bằng nhau, AD = BC và AC = BD.',
          en: 'Isosceles trapezoid: equal base angles, AD = BC, and AC = BD.'
        },
        counter: {
          vi: 'Hình bình hành này cũng là hình thang: AD = BC nhưng hai góc kề đáy khác nhau, AC ≠ BD → không cân.',
          en: 'This parallelogram is also a trapezoid: AD = BC, yet its base angles differ and AC ≠ BD → not isosceles.'
        }
      }[state.mode];
      var measures = 'AD = ' + len[0] + ', BC = ' + len[1] + ' · AC = ' + len[2] + ', BD = ' + len[3];
      show(msg, {
        vi: measures.replace(/(\d)\.(\d)/g, '$1,$2').replace(/, (BC|BD)/g, '; $1') + ' → ' + note.vi,
        en: measures + ' → ' + note.en
      });
    }

    [h('div', { class: 'wk-controls' }, [modeRow, sliderRow]), figBox, readout, msg].forEach(function (el) { container.appendChild(el); });
    refresh();
  }

  widget.model = model;
  root.KL.registerWidget('m8-quadrilaterals/quad-explorer', widget);
})(typeof window === 'undefined' ? globalThis : window);
