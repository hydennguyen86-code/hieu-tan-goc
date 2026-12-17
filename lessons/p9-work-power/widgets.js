(function (root) {
  'use strict';
  var KL = root.KL;

  var model = {
    work: function (F, s) {
      return Number(F) * Number(s);
    },
    power: function (A, t) {
      var time = Number(t);
      if (time <= 0) return 0;
      return Number(A) / time;
    }
  };

  function fmtVi(n) {
    return (Math.round(n * 10) / 10).toString().replace('.', ',');
  }

  function fmtEn(n) {
    return (Math.round(n * 10) / 10).toString();
  }

  function liftCrate(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var S = KL.svg, el = S.el;

    var F = 400;
    var s = 2;
    var t = 8;

    var wrap = h('div.wk-wrap');
    var svg = S.create(640, 230, { alt: { vi: 'Mô phỏng nâng thùng hàng tính công và công suất', en: 'Crate lifting simulation for work and power' } });
    var controls = h('div.wk-controls', {
      style: 'display:flex;flex-direction:column;gap:10px;margin-top:10px;'
    });
    var readouts = h('div.wk-msg', { style: 'margin-top:10px;' });

    function makeSlider(labelObj, min, max, step, val, unit, onChange) {
      var out = h('span.wk-value', { style: 'min-width:74px;text-align:right;font-weight:700;' }, val + ' ' + unit);
      var inp = h('input', {
        type: 'range',
        min: String(min),
        max: String(max),
        step: String(step),
        value: String(val),
        style: 'flex:1;min-width:140px;',
        oninput: function () {
          var v = Number(inp.value);
          out.textContent = v + ' ' + unit;
          onChange(v);
        }
      });
      var lbl = h('label.wk-label', { style: 'min-width:150px;font-weight:600;' }, bi(labelObj, 'span'));
      controls.appendChild(h('div', { style: 'display:flex;align-items:center;gap:10px;flex-wrap:wrap;' }, [lbl, inp, out]));
    }

    makeSlider({ vi: 'Lực nâng F', en: 'Lifting force F' }, 100, 1000, 50, F, 'N', function (v) {
      F = v;
      render();
    });
    makeSlider({ vi: 'Độ cao nâng s', en: 'Lift height s' }, 1, 10, 1, s, 'm', function (v) {
      s = v;
      render();
    });
    makeSlider({ vi: 'Thời gian t', en: 'Time t' }, 2, 20, 1, t, 's', function (v) {
      t = v;
      render();
    });

    wrap.appendChild(svg);
    wrap.appendChild(controls);
    wrap.appendChild(readouts);
    host.appendChild(wrap);

    function render() {
      var A = model.work(F, s);
      var P = model.power(A, t);

      if (ctx && ctx.done) {
        if (A >= 2000) ctx.done('p9wp-t1');
        if (t <= 4 && P >= 400) ctx.done('p9wp-t2');
      }

      S.clear(svg);

      svg.appendChild(el('rect', { x: 20, y: 196, width: 600, height: 18, rx: 4, fill: '#cbd5e1' }));
      svg.appendChild(el('rect', { x: 240, y: 12, width: 160, height: 14, rx: 4, fill: '#334155' }));
      var crateY = 152 - Math.round((s - 1) * 10);
      svg.appendChild(el('line', { x1: 320, y1: 26, x2: 320, y2: crateY, stroke: '#475569', 'stroke-width': 5 }));

      svg.appendChild(el('rect', {
        x: 276, y: crateY, width: 88, height: 44, rx: 6,
        fill: '#f59e0b', stroke: '#92400e', 'stroke-width': 4
      }));
      svg.appendChild(el('text', {
        x: 320, y: crateY + 32, 'text-anchor': 'middle',
        'font-size': 30, 'font-weight': 700, fill: '#ffffff',
        text: F + ' N'
      }));

      var arrowLen = 28 + Math.round((F / 1000) * 44);
      svg.appendChild(el('line', {
        x1: 224, y1: crateY + 34, x2: 224, y2: crateY + 34 - arrowLen,
        stroke: '#dc2626', 'stroke-width': 6
      }));
      svg.appendChild(el('polygon', {
        points: '224,' + (crateY + 24 - arrowLen) + ' 212,' + (crateY + 40 - arrowLen) + ' 236,' + (crateY + 40 - arrowLen),
        fill: '#dc2626'
      }));

      svg.appendChild(el('line', {
        x1: 430, y1: 196, x2: 430, y2: crateY + 44,
        stroke: '#2563eb', 'stroke-width': 5, 'stroke-dasharray': '8,6'
      }));
      svg.appendChild(el('text', {
        x: 500, y: Math.max(66, crateY + 40), 'text-anchor': 'middle',
        'font-size': 30, 'font-weight': 700, fill: '#1d4ed8',
        text: 's = ' + s + ' m'
      }));

      ui.clear(readouts);
      readouts.appendChild(h('div.wk-value', { style: 'font-weight:700;margin-bottom:4px;' }, bi({
        vi: 'Công cơ học: A = F · s = ' + F + ' · ' + s + ' = ' + fmtVi(A) + ' J',
        en: 'Mechanical work: A = F · s = ' + F + ' · ' + s + ' = ' + fmtEn(A) + ' J'
      }, 'span')));
      readouts.appendChild(h('div.wk-value', { style: 'font-weight:700;' }, bi({
        vi: 'Công suất: P = A / t = ' + fmtVi(A) + ' / ' + t + ' = ' + fmtVi(P) + ' W',
        en: 'Power: P = A / t = ' + fmtEn(A) + ' / ' + t + ' = ' + fmtEn(P) + ' W'
      }, 'span')));
    }

    render();
    return { destroy: function () {} };
  }
  liftCrate.model = model;

  KL.registerWidget('p9-work-power/lift-crate', liftCrate);
})(typeof window !== 'undefined' ? window : globalThis);
