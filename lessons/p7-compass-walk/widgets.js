/* p7-compass-walk/widgets.js - Compass & triangle trail explorer (no Pythagorean theorem).
 * Rule 19 & 20 safe: lowercase onclick, ctx.done, array children in h(), class: not className:, no .children.forEach.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var ROUTES = [
    { id: 'r1', ab: 320, bc: 280, ac: 440, labelVi: 'Chặng 1: AB=320 m, BC=280 m (AC=440 m)', labelEn: 'Route 1: AB=320 m, BC=280 m (AC=440 m)' },
    { id: 'r2', ab: 500, bc: 360, ac: 680, labelVi: 'Chặng 2: AB=500 m, BC=360 m (AC=680 m)', labelEn: 'Route 2: AB=500 m, BC=360 m (AC=680 m)' },
    { id: 'r3', ab: 240, bc: 380, ac: 480, labelVi: 'Chặng 3: AB=240 m, BC=380 m (AC=480 m)', labelEn: 'Route 3: AB=240 m, BC=380 m (AC=480 m)' }
  ];

  var model = {
    ROUTES: ROUTES,
    isTriangle: function (a, b, c) {
      return a > 0 && b > 0 && c > 0 && (a + b > c) && (a + c > b) && (b + c > a);
    },
    pathLength: function (legs) {
      var s = 0;
      for (var i = 0; i < legs.length; i++) s += legs[i];
      return s;
    },
    needleOk: function (nearIron) {
      return !nearIron;
    },
    check: function (task, answer) {
      if (task === 'check-tri') return String(answer) === 'no';
      if (task === 'check-short') return String(answer) === 'shorter';
      return false;
    }
  };

  function render(host, ctx) {
    var ui = KL.ui, svg = KL.svg;
    var routeIdx = 0;
    var nearIron = false;
    var wrap = ui.h('div', { class: 'kl-widget p7cw-widget' }, []);
    var stage = svg.el('svg', { viewBox: '0 0 380 212', class: 'kl-svg-stage', role: 'img', 'aria-label': 'Bản đồ lưới và kim la bàn' });
    var ctrlRow = ui.h('div', { class: 'kl-row' }, []);
    var readOut = ui.h('div', { class: 'kl-readout' }, []);
    var quizBox = ui.h('div', { class: 'kl-quiz' }, []);

    function draw() {
      while (stage.firstChild) stage.removeChild(stage.firstChild);
      var r = ROUTES[routeIdx];
      var detour = model.pathLength([r.ab, r.bc]);
      var diff = detour - r.ac;

      stage.appendChild(svg.el('rect', { x: 4, y: 4, width: 372, height: 204, rx: 12, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      // Trail triangle on left
      stage.appendChild(svg.el('line', { x1: 36, y1: 136, x2: 112, y2: 36, stroke: '#c2410c', 'stroke-width': 3.2 }));
      stage.appendChild(svg.el('line', { x1: 112, y1: 36, x2: 236, y2: 136, stroke: '#c2410c', 'stroke-width': 3.2 }));
      stage.appendChild(svg.el('line', { x1: 36, y1: 136, x2: 236, y2: 136, stroke: '#15803d', 'stroke-width': 3.2, 'stroke-dasharray': '7,4' }));
      stage.appendChild(svg.el('circle', { cx: 36, cy: 136, r: 5, fill: '#1d4ed8' }));
      stage.appendChild(svg.el('circle', { cx: 112, cy: 36, r: 5, fill: '#c2410c' }));
      stage.appendChild(svg.el('circle', { cx: 236, cy: 136, r: 5, fill: '#15803d' }));
      stage.appendChild(svg.el('text', { x: 22, y: 162, 'font-size': 20, 'font-weight': 800, fill: '#1d4ed8', text: 'A' }));
      stage.appendChild(svg.el('text', { x: 112, y: 26, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: '#c2410c', text: 'B' }));
      stage.appendChild(svg.el('text', { x: 240, y: 162, 'font-size': 20, 'font-weight': 800, fill: '#15803d', text: 'C' }));
      stage.appendChild(svg.el('text', { x: 190, y: 198, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: '#15803d', text: 'AC = ' + r.ac + ' m, đi vòng ' + detour + ' m' }));

      // Compass dial on right
      stage.appendChild(svg.el('circle', { cx: 316, cy: 84, r: 44, fill: nearIron ? '#fee2e2' : '#dbeafe', stroke: nearIron ? '#dc2626' : '#1d4ed8', 'stroke-width': 2.4 }));
      stage.appendChild(svg.el('text', { x: 316, y: 32, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: '#1e293b', text: 'Bắc (N)' }));
      if (nearIron) {
        stage.appendChild(svg.el('line', { x1: 292, y1: 100, x2: 344, y2: 70, stroke: '#dc2626', 'stroke-width': 3.6 }));
        stage.appendChild(svg.el('text', { x: 316, y: 156, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: '#dc2626', text: 'Nhiễu sắt!' }));
      } else {
        stage.appendChild(svg.el('line', { x1: 316, y1: 112, x2: 316, y2: 58, stroke: '#dc2626', 'stroke-width': 3.6 }));
        stage.appendChild(svg.el('text', { x: 316, y: 156, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: '#15803d', text: 'Đúng hướng' }));
      }

      while (readOut.firstChild) readOut.removeChild(readOut.firstChild);
      readOut.appendChild(ui.bi({
        vi: 'Đi vòng AB+BC = ' + detour + ' m > AC = ' + r.ac + ' m (dài hơn ' + diff + ' m) · La bàn: ' + (model.needleOk(nearIron) ? 'ổn định Bắc–Nam' : 'BỊ LỆCH do sắt gần!'),
        en: 'Detour AB+BC = ' + detour + ' m > AC = ' + r.ac + ' m (+' + diff + ' m) · Compass: ' + (model.needleOk(nearIron) ? 'steady N–S' : 'DEFLECTED by iron!')
      }, 'span'));

      if (nearIron) ctx.done('test-iron');
      if (routeIdx > 0) ctx.done('compare-path');
    }

    for (var i = 0; i < ROUTES.length; i++) {
      (function (idx) {
        ctrlRow.appendChild(ui.h('button', {
          type: 'button',
          class: 'kl-btn',
          'data-route': ROUTES[idx].id,
          onclick: function () { routeIdx = idx; draw(); }
        }, [ui.bi({ vi: ROUTES[idx].labelVi, en: ROUTES[idx].labelEn }, 'span')]));
      })(i);
    }

    ctrlRow.appendChild(ui.h('button', {
      type: 'button',
      class: 'kl-btn',
      'data-iron': 'toggle',
      onclick: function () { nearIron = !nearIron; draw(); }
    }, [ui.bi({ vi: 'Đặt/bỏ vật sắt gần la bàn', en: 'Toggle iron near compass' }, 'span')]));

    var q1 = ui.h('div', { class: 'kl-q' }, [ui.bi({ vi: '1) Ba đoạn 210 m, 320 m, 600 m có tạo thành tam giác không?', en: '1) Can 210 m, 320 m, 600 m form a triangle?' }, 'span')]);
    q1.appendChild(ui.h('button', {
      type: 'button', class: 'kl-btn', 'data-q1': 'no',
      onclick: function () { if (model.check('check-tri', 'no')) ctx.done('check-tri'); }
    }, [ui.bi({ vi: 'Không (210+320 < 600)', en: 'No (210+320 < 600)' }, 'span')]));
    q1.appendChild(ui.h('button', {
      type: 'button', class: 'kl-btn', 'data-q1': 'yes',
      onclick: function () { if (model.check('check-tri', 'yes')) ctx.done('check-tri'); }
    }, [ui.bi({ vi: 'Có, ba số nào cũng được', en: 'Yes, any three numbers work' }, 'span')]));

    var q2 = ui.h('div', { class: 'kl-q' }, [ui.bi({ vi: '2) So sánh đường thẳng AC với đường vòng AB + BC:', en: '2) Compare straight AC with detour AB + BC:' }, 'span')]);
    q2.appendChild(ui.h('button', {
      type: 'button', class: 'kl-btn', 'data-q2': 'shorter',
      onclick: function () { if (model.check('check-short', 'shorter')) ctx.done('check-short'); }
    }, [ui.bi({ vi: 'AC luôn ngắn hơn AB + BC', en: 'AC is always shorter than AB + BC' }, 'span')]));
    q2.appendChild(ui.h('button', {
      type: 'button', class: 'kl-btn', 'data-q2': 'equal',
      onclick: function () { if (model.check('check-short', 'equal')) ctx.done('check-short'); }
    }, [ui.bi({ vi: 'Bằng nhau', en: 'They are equal' }, 'span')]));

    quizBox.appendChild(q1);
    quizBox.appendChild(q2);
    wrap.appendChild(stage);
    wrap.appendChild(ctrlRow);
    wrap.appendChild(readOut);
    wrap.appendChild(quizBox);
    host.appendChild(wrap);
    draw();
  }

  render.model = model;
  KL.registerWidget('p7-compass-walk/trail-map', render);
})(typeof window !== 'undefined' ? window : globalThis);
