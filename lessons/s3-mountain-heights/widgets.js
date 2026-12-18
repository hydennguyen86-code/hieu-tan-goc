/* s3-mountain-heights/widgets.js - Vertical height ruler for Vietnamese mountains & assumed hill.
 * Rule 19 & 20 safe: lowercase onclick, ctx.done, array children in h(), class: not className:, no .children.forEach.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var PLACES = {
    hill:     { vi: 'Đồi gần trường (giả sử)', en: 'School hill (assumed)', h: 140,  color: '#15803d', kind: 'hill' },
    baden:    { vi: 'Núi Bà Đen',              en: 'Ba Den Mtn',            h: 986,  color: '#c2410c', kind: 'mountain' },
    bavi:     { vi: 'Núi Ba Vì',               en: 'Ba Vi Mtn',             h: 1296, color: '#1d4ed8', kind: 'mountain' },
    fansipan: { vi: 'Phan-xi-păng',            en: 'Fansipan',              h: 3143, color: '#6d28d9', kind: 'mountain' }
  };
  var IDS = ['hill', 'baden', 'bavi', 'fansipan'];

  var model = {
    PLACES: PLACES,
    heightOf: function (id) {
      return PLACES[id] ? PLACES[id].h : 0;
    },
    order: function (ids) {
      return ids.slice().sort(function (a, b) {
        return model.heightOf(a) - model.heightOf(b);
      });
    },
    round100: function (n) {
      return Math.round(n / 100) * 100;
    },
    check: function (task, answer) {
      if (task === 'check-order') return String(answer) === 'hill,baden,bavi,fansipan';
      if (task === 'check-round') return Number(answer) === 1000;
      return false;
    }
  };

  function render(host, ctx) {
    var ui = KL.ui, svg = KL.svg;
    var active = 'baden';
    var wrap = ui.h('div', { class: 'kl-widget s3mh-widget' }, []);
    var stage = svg.el('svg', { viewBox: '0 0 380 180', class: 'kl-svg-stage', role: 'img', 'aria-label': 'Thước độ cao núi và đồi' });
    var btnRow = ui.h('div', { class: 'kl-row' }, []);
    var readOut = ui.h('div', { class: 'kl-readout' }, []);
    var quizBox = ui.h('div', { class: 'kl-quiz' }, []);

    function draw() {
      while (stage.firstChild) stage.removeChild(stage.firstChild);
      stage.appendChild(svg.el('rect', { x: 2, y: 4, width: 376, height: 172, rx: 12, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      stage.appendChild(svg.el('line', { x1: 60, y1: 22, x2: 60, y2: 150, stroke: '#1e293b', 'stroke-width': 2.2 }));
      var ticks = [0, 1000, 2000, 3000];
      for (var t = 0; t < ticks.length; t++) {
        var ty = 150 - Math.round((ticks[t] / 3500) * 124);
        stage.appendChild(svg.el('line', { x1: 56, y1: ty, x2: 372, y2: ty, stroke: '#e2e8f0', 'stroke-width': 1.2 }));
        stage.appendChild(svg.el('text', { x: 52, y: ty + 6, 'text-anchor': 'end', 'font-size': 18, 'font-weight': 700, fill: '#475569', text: String(ticks[t]) }));
      }

      for (var i = 0; i < IDS.length; i++) {
        var id = IDS[i];
        var p = PLACES[id];
        var barH = Math.max(8, Math.round((p.h / 3500) * 124));
        var bx = 76 + i * 72;
        var by = 150 - barH;
        var isSel = id === active;
        stage.appendChild(svg.el('rect', {
          x: bx, y: by, width: 52, height: barH, rx: 5,
          fill: p.color, opacity: isSel ? 1 : 0.45,
          stroke: isSel ? '#0f172a' : 'none', 'stroke-width': isSel ? 2.4 : 0
        }));
        stage.appendChild(svg.el('text', { x: bx + 26, y: Math.max(22, by - 5), 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: p.color, text: p.h + ' m' }));
      }

      var cur = PLACES[active];
      while (readOut.firstChild) readOut.removeChild(readOut.firstChild);
      readOut.appendChild(ui.bi({
        vi: cur.vi + ': ' + cur.h + ' m (làm tròn trăm: ' + model.round100(cur.h) + ' m).',
        en: cur.en + ': ' + cur.h + ' m (rounded to 100: ' + model.round100(cur.h) + ' m).'
      }, 'span'));

      if (active === 'hill') ctx.done('place-hill');
      if (active === 'fansipan') ctx.done('place-peak');
    }

    for (var i = 0; i < IDS.length; i++) {
      (function (id) {
        var p = PLACES[id];
        btnRow.appendChild(ui.h('button', {
          type: 'button',
          class: 'kl-btn',
          'data-place': id,
          onclick: function () { active = id; draw(); }
        }, [ui.bi({ vi: p.vi, en: p.en }, 'span')]));
      })(IDS[i]);
    }

    var q1 = ui.h('div', { class: 'kl-q' }, [ui.bi({ vi: '1) Xếp 4 địa điểm từ THẤP đến CAO:', en: '1) Order all 4 places LOWEST to HIGHEST:' }, 'span')]);
    var q1Opts = [
      { v: 'hill,baden,bavi,fansipan', vi: 'Đồi → Bà Đen → Ba Vì → Phan-xi-păng', en: 'Hill → Ba Den → Ba Vi → Fansipan' },
      { v: 'hill,bavi,baden,fansipan', vi: 'Đồi → Ba Vì → Bà Đen → Phan-xi-păng', en: 'Hill → Ba Vi → Ba Den → Fansipan' }
    ];
    for (var a = 0; a < q1Opts.length; a++) {
      (function (opt) {
        q1.appendChild(ui.h('button', {
          type: 'button',
          class: 'kl-btn',
          'data-q1': opt.v,
          onclick: function () { if (model.check('check-order', opt.v)) ctx.done('check-order'); }
        }, [ui.bi({ vi: opt.vi, en: opt.en }, 'span')]));
      })(q1Opts[a]);
    }

    var q2 = ui.h('div', { class: 'kl-q' }, [ui.bi({ vi: '2) Làm tròn độ cao 986 m đến hàng trăm:', en: '2) Round 986 m to the nearest hundred:' }, 'span')]);
    var q2Opts = [900, 1000, 990];
    for (var b = 0; b < q2Opts.length; b++) {
      (function (v) {
        q2.appendChild(ui.h('button', {
          type: 'button',
          class: 'kl-btn',
          'data-q2': String(v),
          onclick: function () { if (model.check('check-round', v)) ctx.done('check-round'); }
        }, [v + ' m']));
      })(q2Opts[b]);
    }

    quizBox.appendChild(q1);
    quizBox.appendChild(q2);
    wrap.appendChild(stage);
    wrap.appendChild(btnRow);
    wrap.appendChild(readOut);
    wrap.appendChild(quizBox);
    host.appendChild(wrap);
    draw();
  }

  render.model = model;
  KL.registerWidget('s3-mountain-heights/height-ruler', render);
})(typeof window !== 'undefined' ? window : globalThis);
