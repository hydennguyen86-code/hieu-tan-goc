/* b7-leaf-water/widgets.js - Leaf transpiration bag & proportion explorer.
 * Rule 19 & 20 safe: lowercase onclick, ctx.done, array children in h(), class: not className:, no .children.forEach.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var LEAVES = [10, 20, 30, 40];

  var model = {
    waterMl: function (leaves, sunny) {
      var rate = sunny ? 0.5 : 0.2;
      return Math.round(leaves * rate * 10) / 10;
    },
    solveProportion: function (a, b, c) {
      return Math.round(((a * c) / b) * 100) / 100;
    },
    check: function (task, answer) {
      if (task === 'check-prop') return Number(answer) === 12;
      if (task === 'check-limit') return String(answer) === 'shade';
      return false;
    }
  };

  function render(host, ctx) {
    var ui = KL.ui, svg = KL.svg;
    var leaves = 10;
    var sunny = true;
    var wrap = ui.h('div', { class: 'kl-widget b7lw-widget' }, []);
    var stage = svg.el('svg', { viewBox: '0 0 380 168', class: 'kl-svg-stage', role: 'img', 'aria-label': 'Túi ni lông đo nước thoát qua lá' });
    var ctrlRow = ui.h('div', { class: 'kl-row' }, []);
    var readOut = ui.h('div', { class: 'kl-readout' }, []);
    var quizBox = ui.h('div', { class: 'kl-quiz' }, []);

    function draw() {
      while (stage.firstChild) stage.removeChild(stage.firstChild);
      var ml = model.waterMl(leaves, sunny);
      var ratio = Math.round((ml / leaves) * 10) / 10;

      stage.appendChild(svg.el('rect', { x: 8, y: 8, width: 364, height: 152, rx: 12, fill: sunny ? '#fefce8' : '#eff6ff', stroke: sunny ? '#c2410c' : '#1d4ed8', 'stroke-width': 2.2 }));
      // Bag outline with branch & droplets
      stage.appendChild(svg.el('rect', { x: 26, y: 24, width: 156, height: 118, rx: 16, fill: '#fff', opacity: 0.8, stroke: '#94a3b8', 'stroke-width': 2, 'stroke-dasharray': '5,3' }));
      stage.appendChild(svg.el('line', { x1: 42, y1: 126, x2: 146, y2: 44, stroke: '#15803d', 'stroke-width': 3.5 }));
      var leafIcons = Math.min(8, Math.round(leaves / 5));
      for (var i = 0; i < leafIcons; i++) {
        stage.appendChild(svg.el('circle', { cx: 60 + i * 12, cy: 112 - i * 9, r: 6, fill: '#22c55e' }));
      }
      var drops = Math.min(10, Math.max(2, Math.round(ml / 2)));
      for (var d = 0; d < drops; d++) {
        stage.appendChild(svg.el('circle', { cx: 42 + (d % 5) * 28, cy: 122 - Math.floor(d / 5) * 24, r: 3.5, fill: '#2563eb' }));
      }

      // Measuring cylinder on right
      stage.appendChild(svg.el('rect', { x: 222, y: 26, width: 42, height: 112, rx: 6, fill: '#fff', stroke: '#1e293b', 'stroke-width': 2 }));
      var fillH = Math.min(104, Math.round((ml / 20) * 104));
      stage.appendChild(svg.el('rect', { x: 224, y: 136 - fillH, width: 38, height: fillH, rx: 4, fill: '#3b82f6' }));
      stage.appendChild(svg.el('text', { x: 316, y: 66, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: '#1d4ed8', text: String(ml).replace('.', ',') + ' mL' }));
      stage.appendChild(svg.el('text', { x: 316, y: 96, 'text-anchor': 'middle', 'font-size': 19, 'font-weight': 700, fill: '#15803d', text: leaves + ' lá' }));
      stage.appendChild(svg.el('text', { x: 316, y: 124, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 700, fill: sunny ? '#c2410c' : '#1d4ed8', text: String(ratio).replace('.', ',') + ' mL/lá' }));

      while (readOut.firstChild) readOut.removeChild(readOut.firstChild);
      readOut.appendChild(ui.bi({
        vi: (sunny ? 'Ngoài nắng' : 'Trong bóng râm') + ' · ' + leaves + ' lá → ' + String(ml).replace('.', ',') + ' mL (tỉ số ' + String(ratio).replace('.', ',') + ' mL/lá, giả sử).',
        en: (sunny ? 'Sunny' : 'Shaded') + ' · ' + leaves + ' leaves → ' + ml + ' mL (ratio ' + ratio + ' mL/leaf, assumed).'
      }, 'span'));

      if (sunny && leaves >= 20) ctx.done('try-sunny');
      if (!sunny) ctx.done('try-shade');
    }

    for (var i = 0; i < LEAVES.length; i++) {
      (function (n) {
        ctrlRow.appendChild(ui.h('button', {
          type: 'button',
          class: 'kl-btn',
          'data-leaves': String(n),
          onclick: function () { leaves = n; draw(); }
        }, [ui.bi({ vi: n + ' lá', en: n + ' leaves' }, 'span')]));
      })(LEAVES[i]);
    }

    ctrlRow.appendChild(ui.h('button', {
      type: 'button',
      class: 'kl-btn',
      'data-env': 'toggle',
      onclick: function () { sunny = !sunny; draw(); }
    }, [ui.bi({ vi: 'Đổi Nắng / Râm', en: 'Toggle Sun / Shade' }, 'span')]));

    var q1 = ui.h('div', { class: 'kl-q' }, [ui.bi({ vi: '1) Ngoài nắng (5/10 = x/24): 24 lá thoát mấy mL?', en: '1) Sunny (5/10 = x/24): mL for 24 leaves?' }, 'span')]);
    var q1Opts = [10, 12, 24];
    for (var a = 0; a < q1Opts.length; a++) {
      (function (v) {
        q1.appendChild(ui.h('button', {
          type: 'button', class: 'kl-btn', 'data-q1': String(v),
          onclick: function () { if (model.check('check-prop', v)) ctx.done('check-prop'); }
        }, [v + ' mL']));
      })(q1Opts[a]);
    }

    var q2 = ui.h('div', { class: 'kl-q' }, [ui.bi({ vi: '2) Vì sao 20 lá trong râm (4 mL) thoát ít hơn 10 lá ngoài nắng (5 mL)?', en: '2) Why do 20 shaded leaves (4 mL) lose less than 10 sunny ones (5 mL)?' }, 'span')]);
    q2.appendChild(ui.h('button', {
      type: 'button', class: 'kl-btn', 'data-q2': 'shade',
      onclick: function () { if (model.check('check-limit', 'shade')) ctx.done('check-limit'); }
    }, [ui.bi({ vi: 'Bóng râm làm giảm tốc độ thoát nước mỗi lá', en: 'Shade lowers water loss per leaf' }, 'span')]));
    q2.appendChild(ui.h('button', {
      type: 'button', class: 'kl-btn', 'data-q2': 'always',
      onclick: function () { if (model.check('check-limit', 'always')) ctx.done('check-limit'); }
    }, [ui.bi({ vi: 'Đo sai vì tỉ lệ thức luôn đúng', en: 'Mismeasured; proportion always holds' }, 'span')]));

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
  KL.registerWidget('b7-leaf-water/leaf-bag', render);
})(typeof window !== 'undefined' ? window : globalThis);
