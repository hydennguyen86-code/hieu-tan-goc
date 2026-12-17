(function (root) {
  'use strict';
  var KL = root.KL;

  var model = {
    rSeries: function (r1, r2) {
      return r1 + r2;
    },
    rParallel: function (r1, r2) {
      return (r1 * r2) / (r1 + r2);
    },
    current: function (u, r) {
      return u / r;
    },
    wireResistance: function (rho, l, s) {
      return (rho * l) / s;
    }
  };

  function fmt(num, isVi) {
    var s = (Math.round(num * 100) / 100).toString();
    return isVi ? s.replace('.', ',') : s;
  }

  function twoResistors(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var S = KL.svg, el = S.el;
    var mode = 'series';
    var r1 = 6;
    var r2 = 12;
    var u = 12;
    var sawSeries = false;
    var sawParallel = false;

    var wrap = h('div.wk-wrap');
    var svg = S.create(640, 260, { alt: { vi: 'Sơ đồ mạch hai điện trở nối tiếp hoặc song song', en: 'Two-resistor series or parallel circuit diagram' } });
    var modeRow = h('div.wk-controls', { style: 'display:flex;gap:8px;justify-content:center;margin:8px 0;' });
    var sliders = h('div.wk-controls', { style: 'display:flex;flex-direction:column;gap:6px;margin:8px 0;' });
    var readout = h('div.wk-msg');

    var btnSeries = h('button.wk-btn', {
      type: 'button',
      onclick: function () { mode = 'series'; sawSeries = true; render(); }
    }, bi({ vi: 'Mắc nối tiếp', en: 'Series circuit' }, 'span'));

    var btnParallel = h('button.wk-btn', {
      type: 'button',
      onclick: function () { mode = 'parallel'; sawParallel = true; render(); }
    }, bi({ vi: 'Mắc song song', en: 'Parallel circuit' }, 'span'));

    modeRow.appendChild(btnSeries);
    modeRow.appendChild(btnParallel);

    var r1Lbl = h('div.wk-label');
    var r1Inp = h('input', {
      type: 'range', min: '2', max: '20', step: '2', value: String(r1),
      oninput: function (e) { r1 = Number(e.target.value); sawSeries = sawSeries || mode === 'series'; render(); }
    });
    var r2Lbl = h('div.wk-label');
    var r2Inp = h('input', {
      type: 'range', min: '2', max: '20', step: '2', value: String(r2),
      oninput: function (e) { r2 = Number(e.target.value); sawSeries = sawSeries || mode === 'series'; render(); }
    });
    var uLbl = h('div.wk-label');
    var uInp = h('input', {
      type: 'range', min: '6', max: '24', step: '6', value: String(u),
      oninput: function (e) { u = Number(e.target.value); render(); }
    });

    sliders.appendChild(r1Lbl); sliders.appendChild(r1Inp);
    sliders.appendChild(r2Lbl); sliders.appendChild(r2Inp);
    sliders.appendChild(uLbl); sliders.appendChild(uInp);

    wrap.appendChild(svg);
    wrap.appendChild(modeRow);
    wrap.appendChild(sliders);
    wrap.appendChild(readout);
    host.appendChild(wrap);

    function render() {
      btnSeries.setAttribute('aria-pressed', mode === 'series' ? 'true' : 'false');
      btnParallel.setAttribute('aria-pressed', mode === 'parallel' ? 'true' : 'false');

      var req = mode === 'series' ? model.rSeries(r1, r2) : model.rParallel(r1, r2);
      var iTot = model.current(u, req);
      if (ctx && ctx.done) {
        if (sawSeries) ctx.done('p9oh-t1');
        if (sawParallel) ctx.done('p9oh-t2');
      }

      S.clear(svg);
      svg.appendChild(el('rect', { x: 0, y: 0, width: 640, height: 260, rx: 12, fill: '#f8fafc' }));
      // Source box on left
      svg.appendChild(el('rect', { x: 36, y: 88, width: 100, height: 84, rx: 10, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 4 }));
      svg.appendChild(el('text', { x: 86, y: 140, 'text-anchor': 'middle', 'font-size': 32, 'font-weight': 700, fill: '#92400e', text: u + ' V' }));

      if (mode === 'series') {
        svg.appendChild(el('polyline', { points: '86,88 86,48 570,48 570,212 86,212 86,172', fill: 'none', stroke: '#334155', 'stroke-width': 5 }));
        svg.appendChild(el('rect', { x: 185, y: 24, width: 126, height: 48, rx: 6, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 4 }));
        svg.appendChild(el('text', { x: 248, y: 58, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: '#1e3a8a', text: 'R1=' + r1 + 'Ω' }));
        svg.appendChild(el('rect', { x: 375, y: 24, width: 126, height: 48, rx: 6, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 4 }));
        svg.appendChild(el('text', { x: 438, y: 58, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: '#14532d', text: 'R2=' + r2 + 'Ω' }));
        svg.appendChild(el('text', { x: 350, y: 150, 'text-anchor': 'middle', 'font-size': 32, 'font-weight': 700, fill: '#dc2626', text: 'I = ' + fmt(iTot, false) + ' A' }));
      } else {
        svg.appendChild(el('polyline', { points: '86,88 86,48 560,48 560,212 86,212 86,172', fill: 'none', stroke: '#334155', 'stroke-width': 5 }));
        svg.appendChild(el('line', { x1: 210, y1: 48, x2: 210, y2: 162, stroke: '#334155', 'stroke-width': 5 }));
        svg.appendChild(el('line', { x1: 210, y1: 162, x2: 500, y2: 162, stroke: '#334155', 'stroke-width': 5 }));
        svg.appendChild(el('line', { x1: 500, y1: 48, x2: 500, y2: 162, stroke: '#334155', 'stroke-width': 5 }));
        svg.appendChild(el('rect', { x: 290, y: 24, width: 132, height: 48, rx: 6, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 4 }));
        svg.appendChild(el('text', { x: 356, y: 58, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: '#1e3a8a', text: 'R1=' + r1 + 'Ω' }));
        svg.appendChild(el('rect', { x: 290, y: 138, width: 132, height: 48, rx: 6, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 4 }));
        svg.appendChild(el('text', { x: 356, y: 172, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: '#14532d', text: 'R2=' + r2 + 'Ω' }));
        svg.appendChild(el('text', { x: 356, y: 118, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: '#dc2626', text: 'I = ' + fmt(iTot, false) + ' A' }));
      }

      ui.clear(r1Lbl);
      r1Lbl.appendChild(bi({ vi: 'Điện trở R1 = ' + r1 + ' Ω', en: 'Resistor R1 = ' + r1 + ' Ω' }, 'span'));
      ui.clear(r2Lbl);
      r2Lbl.appendChild(bi({ vi: 'Điện trở R2 = ' + r2 + ' Ω', en: 'Resistor R2 = ' + r2 + ' Ω' }, 'span'));
      ui.clear(uLbl);
      uLbl.appendChild(bi({ vi: 'Hiệu điện thế nguồn U = ' + u + ' V', en: 'Source voltage U = ' + u + ' V' }, 'span'));

      ui.clear(readout);
      var i1 = mode === 'series' ? iTot : model.current(u, r1);
      var i2 = mode === 'series' ? iTot : model.current(u, r2);
      readout.appendChild(h('div.wk-value', null, bi({
        vi: 'R_tđ = ' + fmt(req, true) + ' Ω · Mạch chính I = ' + fmt(iTot, true) + ' A (I1 = ' + fmt(i1, true) + ' A, I2 = ' + fmt(i2, true) + ' A)',
        en: 'R_eq = ' + fmt(req, false) + ' Ω · Main I = ' + fmt(iTot, false) + ' A (I1 = ' + fmt(i1, false) + ' A, I2 = ' + fmt(i2, false) + ' A)'
      }, 'span')));
    }

    render();
    return { destroy: function () {} };
  }
  twoResistors.model = model;

  KL.registerWidget('p9-ohm/two-resistors', twoResistors);
})(typeof window !== 'undefined' ? window : globalThis);
