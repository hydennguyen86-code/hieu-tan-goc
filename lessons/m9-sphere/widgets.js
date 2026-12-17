/* m9-sphere — Interactive widget: inflate a sphere of radius R
 * Shows S = 4πR², V = (4/3)πR³, and how S scales by k² while V scales by k³.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function r2(v) { return Math.round(v * 100) / 100; }

  function sphere(R) {
    var area = 4 * Math.PI * R * R;
    var vol = (4 / 3) * Math.PI * R * R * R;
    return {
      R: R,
      area: r2(area),
      vol: r2(vol),
      areaPi: r2(4 * R * R),
      volPi: r2((4 * R * R * R) / 3),
      greatCircleAreaPi: r2(R * R)
    };
  }

  function scaleRatio(k) {
    return {
      k: k,
      areaFactor: r2(k * k),
      volFactor: r2(k * k * k)
    };
  }

  function mount(host, ctx) {
    var ui = KL.ui;
    var baseR = 3;
    var state = { R: 3 };

    var wrap = ui.h('div', { class: 'wk-box' });
    var svgWrap = ui.h('div', { class: 'wk-svg-wrap' });
    var readOut = ui.h('div', { class: 'wk-readout' });
    var ctrlRow = ui.h('div', { class: 'wk-controls' });

    var sliderBox = ui.h('label', { class: 'wk-slider' });
    var lbl = ui.bi({ vi: 'Bán kính R:', en: 'Radius R:' }, 'span');
    var valSpan = ui.h('strong', { class: 'wk-val' }, '3 cm');
    var inp = ui.h('input', { type: 'range', min: '2', max: '9', step: '1', value: '3' });
    inp.addEventListener('input', function () {
      state.R = parseFloat(inp.value);
      valSpan.textContent = state.R + ' cm';
      render();
      if (ctx && ctx.complete) ctx.complete('drag-r');
      if (state.R === 6 && ctx && ctx.complete) ctx.complete('hit-double');
      if (ctx && ctx.onInteract) ctx.onInteract();
    });
    sliderBox.appendChild(lbl);
    sliderBox.appendChild(ui.h('span', {}, ' '));
    sliderBox.appendChild(valSpan);
    sliderBox.appendChild(inp);
    ctrlRow.appendChild(sliderBox);

    var btnRow = ui.h('div', { class: 'wk-btn-row' });
    var presets = [
      { R: 3, vi: 'Gốc (R = 3)', en: 'Base (R = 3)' },
      { R: 6, vi: 'Gấp 2 (R = 6)', en: 'Double (R = 6)' },
      { R: 9, vi: 'Gấp 3 (R = 9)', en: 'Triple (R = 9)' }
    ];
    presets.forEach(function (p) {
      var btn = ui.h('button', { type: 'button', class: 'wk-btn' }, ui.bi({ vi: p.vi, en: p.en }, 'span'));
      btn.addEventListener('click', function () {
        state.R = p.R;
        inp.value = String(p.R);
        valSpan.textContent = p.R + ' cm';
        render();
        if (ctx && ctx.complete) {
          ctx.complete('drag-r');
          if (p.R === 6) ctx.complete('hit-double');
        }
        if (ctx && ctx.onInteract) ctx.onInteract();
      });
      btnRow.appendChild(btn);
    });

    function render() {
      var sp = sphere(state.R);
      var k = Math.round((state.R / baseR) * 100) / 100;
      var sc = scaleRatio(k);
      var pxR = 22 + state.R * 6.8;
      var cx = 112, cy = 116;

      var svg = '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' +
        '<rect width="360" height="212" rx="12" fill="#f8fafc"/>' +
        '<defs><radialGradient id="spGrad" cx="35%" cy="30%" r="70%">' +
        '<stop offset="0%" stop-color="#eff6ff"/><stop offset="100%" stop-color="#93c5fd"/>' +
        '</radialGradient></defs>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + pxR + '" fill="url(#spGrad)" stroke="#2563eb" stroke-width="2.2"/>' +
        '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + pxR + '" ry="' + Math.round(pxR * 0.28) + '" fill="none" stroke="#1d4ed8" stroke-width="1.6" stroke-dasharray="4 3"/>' +
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + pxR) + '" y2="' + cy + '" stroke="#ea580c" stroke-width="2.2"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="#1e293b"/>' +
        '<text x="' + (cx + pxR * 0.5) + '" y="' + (cy - 8) + '" text-anchor="middle" font-size="15" font-weight="800" fill="#c2410c">R = ' + state.R + '</text>' +
        '<g class="bi-svg">' +
        '<text class="vi" x="278" y="42" text-anchor="middle" font-size="15" font-weight="800" fill="#1e293b">So với R = 3 cm</text>' +
        '<text class="en" x="278" y="58" text-anchor="middle" font-size="15" font-weight="600" fill="#64748b">Compared to R = 3</text>' +
        '</g>' +
        '<text x="278" y="96" text-anchor="middle" font-size="16" font-weight="800" fill="#1d4ed8">k = ' + k + '×</text>' +
        '<text x="278" y="130" text-anchor="middle" font-size="16" font-weight="800" fill="#15803d">S: ×' + sc.areaFactor + '</text>' +
        '<text x="278" y="164" text-anchor="middle" font-size="16" font-weight="800" fill="#ea580c">V: ×' + sc.volFactor + '</text>' +
        '</svg>';
      svgWrap.innerHTML = svg;

      readOut.innerHTML = '';
      readOut.appendChild(ui.h('div', { class: 'wk-line' }, [
        ui.bi({
          vi: 'Diện tích mặt cầu: S = 4πR² = ' + sp.areaPi + 'π ≈ ' + sp.area + ' cm².',
          en: 'Surface area: S = 4πR² = ' + sp.areaPi + 'π ≈ ' + sp.area + ' cm².'
        }, 'span')
      ]));
      readOut.appendChild(ui.h('div', { class: 'wk-line' }, [
        ui.bi({
          vi: 'Thể tích hình cầu: V = (4/3)πR³ = ' + sp.volPi + 'π ≈ ' + sp.vol + ' cm³.',
          en: 'Volume: V = (4/3)πR³ = ' + sp.volPi + 'π ≈ ' + sp.vol + ' cm³.'
        }, 'span')
      ]));
    }

    wrap.appendChild(svgWrap);
    wrap.appendChild(ctrlRow);
    wrap.appendChild(btnRow);
    wrap.appendChild(readOut);
    host.appendChild(wrap);
    render();
  }

  mount.model = {
    sphere: sphere,
    scaleRatio: scaleRatio
  };

  KL.registerWidget('m9-sphere/inflate-ball', mount);
})(typeof window !== 'undefined' ? window : globalThis);
