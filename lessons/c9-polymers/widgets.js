(function (root) {
  'use strict';
  var KL = root.KL;

  var model = {
    chain: function (n) {
      var k = Math.max(2, Math.min(6, Math.round(Number(n) || 2)));
      return {
        n: k,
        monomer: 'CH₂=CH₂',
        unit: '–CH₂–CH₂–',
        carbons: 2 * k,
        hydrogens: 4 * k,
        formula: '(–CH₂–CH₂–)' + k
      };
    }
  };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var el = KL.svg.el, biText = KL.svg.biText;
    var n = 3;
    var seenMin = false;
    var seenMax = false;

    var wrap = h('div', { class: 'wk-wrap' });
    var ctrl = h('div', { class: 'wk-controls' });
    var lbl = h('label', { class: 'wk-label' }, bi({
      vi: 'Số mắt xích ethylene (n): ',
      en: 'Ethylene repeat units (n): '
    }, 'span'));
    var slider = h('input', {
      type: 'range',
      min: '2',
      max: '6',
      step: '1',
      value: String(n),
      oninput: function (e) {
        n = Number(e.target.value);
        if (n <= 2) seenMin = true;
        if (n >= 5) seenMax = true;
        if (ctx && ctx.done) {
          ctx.done('c9po-t1');
          if (seenMin && seenMax) ctx.done('c9po-t2');
        }
        render();
      }
    });
    ctrl.appendChild(lbl);
    ctrl.appendChild(slider);

    var svg = KL.svg.create(400, 220, {
      alt: {
        vi: 'Mô phỏng ghép n mắt xích ethylene thành mạch polymer PE',
        en: 'Linking n ethylene units into a PE polymer chain'
      }
    });
    var msg = h('div', { class: 'wk-msg' });

    wrap.appendChild(ctrl);
    wrap.appendChild(svg);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    function render() {
      var c = model.chain(n);
      while (svg.firstChild) svg.removeChild(svg.firstChild);

      svg.appendChild(el('rect', {
        x: 8, y: 8, width: 384, height: 204, rx: 12,
        fill: '#f8fafc', stroke: '#0f766e', 'stroke-width': 2.5
      }));

      svg.appendChild(biText(200, 38, {
        vi: 'Mạch PE gồm n = ' + c.n + ' mắt xích',
        en: 'PE chain with n = ' + c.n + ' units'
      }, { size: 20, weight: 700, fill: '#0f172a' }));

      // Draw n linked unit blocks across the middle
      var unitW = 48;
      var gap = 10;
      var totalW = c.n * unitW + (c.n - 1) * gap;
      var startX = Math.round((400 - totalW) / 2);
      var cy = 112;

      for (var i = 0; i < c.n; i++) {
        var x = startX + i * (unitW + gap);
        if (i < c.n - 1) {
          svg.appendChild(el('line', {
            x1: x + unitW, y1: cy, x2: x + unitW + gap, y2: cy,
            stroke: '#334155', 'stroke-width': 3.5
          }));
        }
        svg.appendChild(el('rect', {
          x: x, y: cy - 22, width: unitW, height: 44, rx: 8,
          fill: '#ccfbf1', stroke: '#0f766e', 'stroke-width': 2
        }));
        svg.appendChild(el('text', {
          x: x + unitW / 2, y: cy + 7,
          'text-anchor': 'middle', 'font-size': 19, 'font-weight': 700, fill: '#0f172a',
          text: 'C₂H₄'
        }));
      }

      svg.appendChild(biText(200, 174, {
        vi: 'Tổng: ' + c.carbons + ' C và ' + c.hydrogens + ' H',
        en: 'Total: ' + c.carbons + ' C and ' + c.hydrogens + ' H'
      }, { size: 19, weight: 700, fill: '#0f766e' }));

      while (msg.firstChild) msg.removeChild(msg.firstChild);
      msg.appendChild(bi({
        vi: 'Trùng hợp ' + c.n + ' phân tử monomer CH₂=CH₂ tạo đoạn mạch ' + c.formula + ' (trong thực tế n rất lớn).',
        en: 'Polymerizing ' + c.n + ' CH₂=CH₂ monomers forms ' + c.formula + ' (in real PE, n is very large).'
      }, 'span'));
    }

    render();
  }

  mount.model = model;
  KL.registerWidget('c9-polymers/pe-chain', mount);
})(typeof window !== 'undefined' ? window : globalThis);
