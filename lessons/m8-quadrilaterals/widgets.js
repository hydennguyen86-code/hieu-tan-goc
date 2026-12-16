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
    /* A-B // D-C (bases) and base angles equal (D == C) and not a pure non-iso parallelogram */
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
      pts: [{ x: 110, y: 50 }, { x: 280, y: 65 }, { x: 325, y: 175 }, { x: 70, y: 165 }]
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

    function currentPts() {
      var base = PRESETS[state.mode].pts;
      return base.map(function (p, i) {
        return i === 1 ? { x: p.x + state.shiftX, y: p.y } : { x: p.x, y: p.y };
      });
    }

    function sync() {
      var done = tasksDone(state);
      for (var i = 0; i < done.length; i++) ctx.done(done[i]);
    }

    function render() {
      clear(container);
      var pts = currentPts();
      var ang = angles(pts);
      var sum = Math.round(angleSum(pts));
      var iso = isIsoTrapezoid(pts);
      var ad = dist(pts[0], pts[3]).toFixed(1);
      var bc = dist(pts[1], pts[2]).toFixed(1);
      var ac = dist(pts[0], pts[2]).toFixed(1);
      var bd = dist(pts[1], pts[3]).toFixed(1);

      var btns = h('div', { class: 'wk-row' });
      ['general', 'iso', 'counter'].forEach(function (k) {
        btns.appendChild(h('button', {
          type: 'button',
          class: 'wk-btn' + (state.mode === k ? ' is-active' : ''),
          onClick: function () {
            state.mode = k;
            state.shiftX = 0;
            if (k === 'iso') state.checkedIso = true;
            if (k === 'counter') state.checkedCounter = true;
            sync();
            render();
          }
        }, [bi({ vi: PRESETS[k].vi, en: PRESETS[k].en })]));
      });

      var sliderRow = h('div', { class: 'wk-row' }, [
        h('span', { class: 'wk-label' }, [bi({ vi: 'Dịch đỉnh B:', en: 'Shift vertex B:' })]),
        h('input', {
          type: 'range',
          min: -40,
          max: 40,
          step: 5,
          value: state.shiftX,
          onInput: function (e) {
            state.shiftX = Number(e.target.value);
            if (state.mode === 'general' && state.shiftX !== 0) state.movedGeneral = true;
            sync();
            render();
          }
        })
      ]);

      var polyStr = pts.map(function (p) { return p.x + ',' + p.y; }).join(' ');
      var svgHtml = '<svg viewBox="0 0 400 210" style="width:100%;max-width:440px;display:block;margin:8px auto;background:#f8fafc;border-radius:10px;border:1px solid #cbd5e1">' +
        '<polygon points="' + polyStr + '" fill="#dbeafe" fill-opacity="0.55" stroke="#1d4ed8" stroke-width="2.5"/>' +
        '<line x1="' + pts[0].x + '" y1="' + pts[0].y + '" x2="' + pts[2].x + '" y2="' + pts[2].y + '" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 3"/>' +
        '<line x1="' + pts[1].x + '" y1="' + pts[1].y + '" x2="' + pts[3].x + '" y2="' + pts[3].y + '" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="5 3"/>' +
        '<text x="' + (pts[0].x - 18) + '" y="' + (pts[0].y - 6) + '" font-size="18" font-weight="700" fill="#0f172a">A</text>' +
        '<text x="' + (pts[1].x + 8) + '" y="' + (pts[1].y - 6) + '" font-size="18" font-weight="700" fill="#0f172a">B</text>' +
        '<text x="' + (pts[2].x + 8) + '" y="' + (pts[2].y + 20) + '" font-size="18" font-weight="700" fill="#0f172a">C</text>' +
        '<text x="' + (pts[3].x - 20) + '" y="' + (pts[3].y + 20) + '" font-size="18" font-weight="700" fill="#0f172a">D</text>' +
        '</svg>';
      var figBox = h('div');
      figBox.innerHTML = svgHtml;

      var readout = h('div', { class: 'wk-value' }, [
        bi({
          vi: 'Â = ' + Math.round(ang[0]) + '°, B̂ = ' + Math.round(ang[1]) + '°, Ĉ = ' + Math.round(ang[2]) + '°, D̂ = ' + Math.round(ang[3]) + '° · Tổng = ' + sum + '°',
          en: 'A = ' + Math.round(ang[0]) + '°, B = ' + Math.round(ang[1]) + '°, C = ' + Math.round(ang[2]) + '°, D = ' + Math.round(ang[3]) + '° · Sum = ' + sum + '°'
        })
      ]);

      var msg = h('div', { class: 'wk-msg' }, [
        bi({
          vi: 'Cạnh bên AD = ' + ad + ', BC = ' + bc + ' · Đường chéo AC = ' + ac + ', BD = ' + bd + ' → ' + (iso ? 'Là hình thang cân (hai góc kề đáy bằng nhau, AC = BD).' : 'Không phải hình thang cân (dù AD = BC nhưng hai góc kề đáy khác nhau, AC ≠ BD).'),
          en: 'Legs AD = ' + ad + ', BC = ' + bc + ' · Diagonals AC = ' + ac + ', BD = ' + bd + ' → ' + (iso ? 'Isosceles trapezoid (equal base angles, AC = BD).' : 'Not an isosceles trapezoid (base angles differ and AC ≠ BD).')
        })
      ]);

      container.appendChild(btns);
      container.appendChild(sliderRow);
      container.appendChild(figBox);
      container.appendChild(readout);
      container.appendChild(msg);
    }

    render();
  }

  widget.model = model;
  root.KL.registerWidget('m8-quadrilaterals/quad-explorer', widget);
})(typeof window === 'undefined' ? globalThis : window);
