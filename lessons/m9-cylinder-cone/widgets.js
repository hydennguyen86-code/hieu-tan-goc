/* m9-cylinder-cone — Interactive widget: spin rectangle / right triangle into cylinder & cone
 * Same base radius r and height h -> compare S_xq and V (V_cone = V_cyl / 3).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function r2(v) { return Math.round(v * 100) / 100; }

  function cylinder(r, h) {
    var sBase = Math.PI * r * r;
    var sLat = 2 * Math.PI * r * h;
    var sTotal = sLat + 2 * sBase;
    var vol = sBase * h;
    return {
      r: r,
      h: h,
      l: h,
      sBase: r2(sBase),
      sLat: r2(sLat),
      sTotal: r2(sTotal),
      vol: r2(vol),
      sLatPi: r2(2 * r * h),
      volPi: r2(r * r * h)
    };
  }

  function cone(r, h) {
    var l = Math.hypot(r, h);
    var sBase = Math.PI * r * r;
    var sLat = Math.PI * r * l;
    var sTotal = sLat + sBase;
    var vol = (sBase * h) / 3;
    return {
      r: r,
      h: h,
      l: r2(l),
      sBase: r2(sBase),
      sLat: r2(sLat),
      sTotal: r2(sTotal),
      vol: r2(vol),
      sLatPi: r2(r * l),
      volPi: r2((r * r * h) / 3)
    };
  }

  function mount(host, ctx) {
    var ui = KL.ui;
    var state = { r: 3, h: 4 };
    var touchedR = false;
    var touchedH = false;

    var wrap = ui.h('div', { class: 'wk-box' });
    var svgWrap = ui.h('div', { class: 'wk-svg-wrap' });
    var readOut = ui.h('div', { class: 'wk-readout' });
    var ctrlRow = ui.h('div', { class: 'wk-controls' });

    function makeSlider(labelObj, min, max, step, init, onInput) {
      var box = ui.h('label', { class: 'wk-slider' });
      var lbl = ui.bi(labelObj, 'span');
      var valSpan = ui.h('strong', { class: 'wk-val' }, String(init) + ' cm');
      var inp = ui.h('input', { type: 'range', min: String(min), max: String(max), step: String(step), value: String(init) });
      inp.addEventListener('input', function () {
        var v = parseFloat(inp.value);
        valSpan.textContent = v + ' cm';
        onInput(v);
      });
      box.appendChild(lbl);
      box.appendChild(ui.h('span', {}, ' '));
      box.appendChild(valSpan);
      box.appendChild(inp);
      return { box: box, inp: inp, valSpan: valSpan };
    }

    var sR = makeSlider({ vi: 'Bán kính r:', en: 'Radius r:' }, 2, 6, 1, state.r, function (v) {
      state.r = v;
      touchedR = true;
      render();
      if (ctx && ctx.complete) ctx.complete('change-r');
      if (ctx && ctx.onInteract) ctx.onInteract();
    });

    var sH = makeSlider({ vi: 'Chiều cao h:', en: 'Height h:' }, 3, 9, 1, state.h, function (v) {
      state.h = v;
      touchedH = true;
      render();
      if (ctx && ctx.complete) ctx.complete('change-h');
      if (ctx && ctx.onInteract) ctx.onInteract();
    });

    var presetWrap = ui.h('div', { class: 'wk-btn-row' });
    var presets = [
      { r: 3, h: 4, vi: 'Bộ 3–4–5', en: '3–4–5 set' },
      { r: 5, h: 12, vi: 'r = 5, h = 6', en: 'r = 5, h = 6', actualH: 6 },
      { r: 6, h: 8, vi: 'Bộ 6–8–10', en: '6–8–10 set' }
    ];
    presets.forEach(function (p) {
      var hh = p.actualH || p.h;
      var btn = ui.h('button', { type: 'button', class: 'wk-btn' }, ui.bi({ vi: p.vi, en: p.en }, 'span'));
      btn.addEventListener('click', function () {
        state.r = p.r;
        state.h = hh;
        sR.inp.value = String(p.r);
        sR.valSpan.textContent = p.r + ' cm';
        sH.inp.value = String(hh);
        sH.valSpan.textContent = hh + ' cm';
        render();
        if (ctx && ctx.complete) {
          ctx.complete('change-r');
          ctx.complete('change-h');
        }
        if (ctx && ctx.onInteract) ctx.onInteract();
      });
      presetWrap.appendChild(btn);
    });

    ctrlRow.appendChild(sR.box);
    ctrlRow.appendChild(sH.box);

    function render() {
      var cyl = cylinder(state.r, state.h);
      var cn = cone(state.r, state.h);
      var scaleR = 16 + state.r * 7.5;
      var scaleH = 42 + state.h * 9.5;
      var baseY = 178;
      var topY = baseY - scaleH;
      var ry = Math.round(scaleR * 0.28);

      var cx1 = 94, cx2 = 266;
      var svg = '<svg viewBox="0 0 360 218" xmlns="http://www.w3.org/2000/svg">' +
        '<rect width="360" height="218" rx="12" fill="#f8fafc"/>' +
        '<line x1="180" y1="14" x2="180" y2="204" stroke="#cbd5e1" stroke-dasharray="4 4"/>' +
        '<g class="bi-svg">' +
        '<text class="vi" x="' + cx1 + '" y="22" text-anchor="middle" font-size="15" font-weight="800" fill="#1d4ed8">Hình trụ</text>' +
        '<text class="en" x="' + cx1 + '" y="38" text-anchor="middle" font-size="15" font-weight="600" fill="#64748b">Cylinder</text>' +
        '</g>' +
        '<g class="bi-svg">' +
        '<text class="vi" x="' + cx2 + '" y="22" text-anchor="middle" font-size="15" font-weight="800" fill="#15803d">Hình nón</text>' +
        '<text class="en" x="' + cx2 + '" y="38" text-anchor="middle" font-size="15" font-weight="600" fill="#64748b">Cone</text>' +
        '</g>' +
        /* Cylinder */
        '<rect x="' + (cx1 - scaleR) + '" y="' + topY + '" width="' + (2 * scaleR) + '" height="' + scaleH + '" fill="#dbeafe" fill-opacity="0.55" stroke="none"/>' +
        '<ellipse cx="' + cx1 + '" cy="' + baseY + '" rx="' + scaleR + '" ry="' + ry + '" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>' +
        '<line x1="' + (cx1 - scaleR) + '" y1="' + topY + '" x2="' + (cx1 - scaleR) + '" y2="' + baseY + '" stroke="#2563eb" stroke-width="2"/>' +
        '<line x1="' + (cx1 + scaleR) + '" y1="' + topY + '" x2="' + (cx1 + scaleR) + '" y2="' + baseY + '" stroke="#2563eb" stroke-width="2"/>' +
        '<ellipse cx="' + cx1 + '" cy="' + topY + '" rx="' + scaleR + '" ry="' + ry + '" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
        '<line x1="' + cx1 + '" y1="' + topY + '" x2="' + cx1 + '" y2="' + baseY + '" stroke="#ea580c" stroke-width="1.8" stroke-dasharray="4 3"/>' +
        '<line x1="' + cx1 + '" y1="' + baseY + '" x2="' + (cx1 + scaleR) + '" y2="' + baseY + '" stroke="#1e293b" stroke-width="1.8"/>' +
        '<text x="' + cx1 + '" y="206" text-anchor="middle" font-size="15" font-weight="800" fill="#1d4ed8">V = ' + cyl.volPi + 'π cm³</text>' +
        /* Cone */
        '<ellipse cx="' + cx2 + '" cy="' + baseY + '" rx="' + scaleR + '" ry="' + ry + '" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
        '<polygon points="' + cx2 + ',' + topY + ' ' + (cx2 - scaleR) + ',' + baseY + ' ' + (cx2 + scaleR) + ',' + baseY + '" fill="#dcfce7" fill-opacity="0.6" stroke="#16a34a" stroke-width="2"/>' +
        '<line x1="' + cx2 + '" y1="' + topY + '" x2="' + cx2 + '" y2="' + baseY + '" stroke="#ea580c" stroke-width="1.8" stroke-dasharray="4 3"/>' +
        '<line x1="' + cx2 + '" y1="' + baseY + '" x2="' + (cx2 + scaleR) + '" y2="' + baseY + '" stroke="#1e293b" stroke-width="1.8"/>' +
        '<text x="' + cx2 + '" y="206" text-anchor="middle" font-size="15" font-weight="800" fill="#15803d">V = ' + cn.volPi + 'π cm³</text>' +
        '</svg>';
      svgWrap.innerHTML = svg;

      readOut.innerHTML = '';
      readOut.appendChild(ui.h('div', { class: 'wk-line' }, [
        ui.bi({
          vi: 'Hình trụ (r = ' + state.r + ', h = ' + state.h + '): Sxq = ' + cyl.sLatPi + 'π ≈ ' + cyl.sLat + ' cm²; V = ' + cyl.volPi + 'π ≈ ' + cyl.vol + ' cm³.',
          en: 'Cylinder (r = ' + state.r + ', h = ' + state.h + '): S_lat = ' + cyl.sLatPi + 'π ≈ ' + cyl.sLat + ' cm²; V = ' + cyl.volPi + 'π ≈ ' + cyl.vol + ' cm³.'
        }, 'span')
      ]));
      readOut.appendChild(ui.h('div', { class: 'wk-line' }, [
        ui.bi({
          vi: 'Hình nón (l = ' + cn.l + ' cm): Sxq = πrl ≈ ' + cn.sLat + ' cm²; V = ' + cn.volPi + 'π ≈ ' + cn.vol + ' cm³ (= 1/3 V trụ).',
          en: 'Cone (l = ' + cn.l + ' cm): S_lat = πrl ≈ ' + cn.sLat + ' cm²; V = ' + cn.volPi + 'π ≈ ' + cn.vol + ' cm³ (= 1/3 V cyl).'
        }, 'span')
      ]));
    }

    wrap.appendChild(svgWrap);
    wrap.appendChild(ctrlRow);
    wrap.appendChild(presetWrap);
    wrap.appendChild(readOut);
    host.appendChild(wrap);
    render();
  }

  mount.model = {
    cylinder: cylinder,
    cone: cone
  };

  KL.registerWidget('m9-cylinder-cone/spin-shape', mount);
})(typeof window !== 'undefined' ? window : globalThis);
