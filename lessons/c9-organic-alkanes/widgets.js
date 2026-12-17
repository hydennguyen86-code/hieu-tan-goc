(function (root) {
  'use strict';
  var KL = root.KL;

  var NAMES = { 1: 'Methane', 2: 'Ethane', 3: 'Propane', 4: 'Butane' };
  var SUB = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
  function sub(num) {
    return String(num).split('').map(function (ch) { return SUB[ch] || ch; }).join('');
  }

  function formula(n) {
    var k = Math.max(1, Math.min(10, Math.round(Number(n) || 1)));
    var h = 2 * k + 2;
    var f = (k === 1 ? 'CH' : 'C' + sub(k) + 'H') + sub(h);
    var condensed = k === 1 ? 'CH₄' : k === 2 ? 'CH₃–CH₃' : k === 3 ? 'CH₃–CH₂–CH₃' : k === 4 ? 'CH₃–CH₂–CH₂–CH₃' : f;
    return {
      n: k,
      h: h,
      formula: f,
      ascii: (k === 1 ? 'CH' : 'C' + k + 'H') + h,
      name: NAMES[k] || ('C' + k + ' alkane'),
      condensed: condensed,
      singleBonds: 3 * k + 1
    };
  }

  function alkaneBuilder(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var el = KL.svg.el;
    var state = { n: 1, seen: { 1: true } };

    var wrap = h('div', { class: 'wk-wrap' });
    var ctrl = h('div', { class: 'wk-row' });
    var lbl = h('label', { class: 'wk-label' }, [bi({ vi: 'Số nguyên tử C (n):', en: 'Carbon atoms (n):' }, 'span')]);
    var slider = h('input', { type: 'range', min: '1', max: '4', step: '1', value: '1', class: 'wk-range' });
    var valSpan = h('span', { class: 'wk-value', text: 'n = 1' });
    ctrl.appendChild(lbl);
    ctrl.appendChild(slider);
    ctrl.appendChild(valSpan);

    var svg = KL.svg.create(640, 240, { vi: 'Mô phỏng lắp phân tử alkane từ C1 đến C4', en: 'Alkane molecule builder from C1 to C4' });
    var readBox = h('div', { class: 'wk-msg' });
    wrap.appendChild(ctrl);
    wrap.appendChild(svg);
    wrap.appendChild(readBox);
    host.appendChild(wrap);

    slider.addEventListener('input', function () {
      state.n = Number(slider.value);
      state.seen[state.n] = true;
      render();
    });

    function render() {
      var info = formula(state.n);
      valSpan.textContent = 'n = ' + info.n;
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      svg.innerHTML = '';

      svg.appendChild(el('rect', { x: 8, y: 8, width: 624, height: 224, rx: 14, fill: '#f8fafc', stroke: '#0f766e', 'stroke-width': 3 }));

      var step = 110;
      var startX = 320 - ((info.n - 1) * step) / 2;
      var cy = 120;

      // Left terminal H
      svg.appendChild(el('line', { x1: startX - 58, y1: cy, x2: startX, y2: cy, stroke: '#475569', 'stroke-width': 4 }));
      svg.appendChild(el('text', { x: startX - 72, y: cy + 10, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: '#2563eb', text: 'H' }));

      // Right terminal H
      var endX = startX + (info.n - 1) * step;
      svg.appendChild(el('line', { x1: endX, y1: cy, x2: endX + 58, y2: cy, stroke: '#475569', 'stroke-width': 4 }));
      svg.appendChild(el('text', { x: endX + 72, y: cy + 10, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: '#2563eb', text: 'H' }));

      for (var i = 0; i < info.n; i++) {
        var cx = startX + i * step;
        if (i < info.n - 1) {
          svg.appendChild(el('line', { x1: cx, y1: cy, x2: cx + step, y2: cy, stroke: '#0f172a', 'stroke-width': 5 }));
        }
        // Top & bottom H
        svg.appendChild(el('line', { x1: cx, y1: cy - 52, x2: cx, y2: cy + 52, stroke: '#475569', 'stroke-width': 4 }));
        svg.appendChild(el('text', { x: cx, y: cy - 62, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: '#2563eb', text: 'H' }));
        svg.appendChild(el('text', { x: cx, y: cy + 84, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: '#2563eb', text: 'H' }));

        // Carbon atom circle
        svg.appendChild(el('circle', { cx: cx, cy: cy, r: 24, fill: '#0f766e', stroke: '#0f172a', 'stroke-width': 3 }));
        svg.appendChild(el('text', { x: cx, y: cy + 10, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 800, fill: '#ffffff', text: 'C' }));
      }

      readBox.innerHTML = '';
      readBox.appendChild(bi({
        vi: info.name + ' · CTPT: ' + info.formula + ' · CTCT thu gọn: ' + info.condensed + ' · Số liên kết đơn: ' + info.singleBonds,
        en: info.name + ' · Formula: ' + info.formula + ' · Condensed: ' + info.condensed + ' · Single bonds: ' + info.singleBonds
      }, 'span'));

      if (state.n >= 3) {
        if (ctx && ctx.done) ctx.done('c9oa-t1');
      }
      if (state.seen[1] && state.seen[4]) {
        if (ctx && ctx.done) ctx.done('c9oa-t2');
      }
    }

    render();
  }

  alkaneBuilder.model = { formula: formula };
  KL.registerWidget('c9-organic-alkanes/alkane-builder', alkaneBuilder);
})(typeof window !== 'undefined' ? window : globalThis);
