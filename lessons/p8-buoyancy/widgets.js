/* Interactive widget for p8-buoyancy:
   Float or Sink? Archimedes Buoyancy Lab.
   Choose liquid (oil, fresh water, saltwater) and solid block (wood, plastic, aluminum, iron)
   plus volume V (cm³). Computes F_A = d·V, P = 10·D_obj·V, float/sink state, and exact submerged fraction. */
(function (root) {
  'use strict';

  var LIQUIDS = {
    oil: { id: 'oil', D: 800, d: 8000, color: '#fde68a', stroke: '#d97706', vi: 'Dầu ăn (800 kg/m³)', en: 'Cooking oil (800 kg/m³)' },
    water: { id: 'water', D: 1000, d: 10000, color: '#bae6fd', stroke: '#0284c7', vi: 'Nước ngọt (1000 kg/m³)', en: 'Fresh water (1000 kg/m³)' },
    brine: { id: 'brine', D: 1030, d: 10300, color: '#99f6e4', stroke: '#0d9488', vi: 'Nước biển (1030 kg/m³)', en: 'Seawater (1030 kg/m³)' }
  };

  var OBJECTS = {
    wood: { id: 'wood', D: 600, color: '#d97706', vi: 'Gỗ (600 kg/m³)', en: 'Wood (600 kg/m³)' },
    plastic: { id: 'plastic', D: 950, color: '#8b5cf6', vi: 'Nhựa (950 kg/m³)', en: 'Plastic (950 kg/m³)' },
    aluminum: { id: 'aluminum', D: 2700, color: '#94a3b8', vi: 'Nhôm (2700 kg/m³)', en: 'Aluminum (2700 kg/m³)' },
    iron: { id: 'iron', D: 7800, color: '#475569', vi: 'Sắt (7800 kg/m³)', en: 'Iron (7800 kg/m³)' }
  };

  function round3(n) {
    return Math.round(n * 1000) / 1000;
  }

  /* F_A = d * V (N), with V in cm³ converted to m³ (* 1e-6). */
  function buoyant(dLiquid, volumeCm3) {
    var d = Number(dLiquid) || 0;
    var v = Math.max(0, Number(volumeCm3) || 0);
    return round3(d * v * 1e-6);
  }

  /* Weight P = 10 * D_obj * V (N), with V in cm³. */
  function weight(Dobj, volumeCm3) {
    var D = Number(Dobj) || 0;
    var v = Math.max(0, Number(volumeCm3) || 0);
    return round3(10 * D * v * 1e-6);
  }

  function floats(Dobj, Dliquid) {
    return Number(Dobj) < Number(Dliquid);
  }

  function submergedFraction(Dobj, Dliquid) {
    var dobj = Number(Dobj) || 0;
    var dliq = Number(Dliquid) || 1;
    if (dobj >= dliq) return 1;
    return round3(dobj / dliq);
  }

  function tasksDone(state) {
    var s = state || {};
    var done = [];
    if (s.sawFloat) done.push('float');
    if (s.sawSink) done.push('sink');
    if (s.plasticInOil && s.plasticInWater) done.push('switch');
    return done;
  }

  function widget(host, ctx) {
    var h = KL.ui.h;
    var bi = KL.ui.bi;
    var svg = KL.svg;

    var state = {
      liquid: 'water',
      object: 'wood',
      volume: 100,
      sawFloat: false,
      sawSink: false,
      plasticInOil: false,
      plasticInWater: false
    };

    var stageEl = h('div', { className: 'kl-stage' });
    var infoEl = h('div', { className: 'kl-readout' });
    var ctrlEl = h('div', { className: 'kl-controls' });
    host.appendChild(stageEl);
    host.appendChild(infoEl);
    host.appendChild(ctrlEl);

    function checkTasks() {
      var liq = LIQUIDS[state.liquid];
      var obj = OBJECTS[state.object];
      if (floats(obj.D, liq.D)) state.sawFloat = true;
      else state.sawSink = true;
      if (state.object === 'plastic' && state.liquid === 'oil') state.plasticInOil = true;
      if (state.object === 'plastic' && (state.liquid === 'water' || state.liquid === 'brine')) state.plasticInWater = true;

      tasksDone(state).forEach(function (id) {
        if (ctx && ctx.done) ctx.done(id);
      });
    }

    function update(patch) {
      Object.keys(patch).forEach(function (k) { state[k] = patch[k]; });
      checkTasks();
      render();
    }

    function render() {
      KL.ui.clear(stageEl);
      KL.ui.clear(infoEl);
      KL.ui.clear(ctrlEl);

      var liq = LIQUIDS[state.liquid];
      var obj = OBJECTS[state.object];
      var isFloat = floats(obj.D, liq.D);
      var frac = submergedFraction(obj.D, liq.D);
      var vSub = round3(state.volume * frac);
      var FAfull = buoyant(liq.d, state.volume);
      var FA = buoyant(liq.d, vSub);
      var P = weight(obj.D, state.volume);

      var s = svg.create(380, 236, {
        alt: 'Liquid tank showing whether the selected block floats or sinks with scaled submerged fraction'
      });

      /* Tank */
      s.appendChild(svg.el('rect', {
        x: 12, y: 16, width: 164, height: 204, rx: 10,
        fill: '#f8fafc', stroke: '#334155', 'stroke-width': 2.5
      }));
      /* Liquid surface at y = 72 */
      s.appendChild(svg.el('rect', {
        x: 14, y: 72, width: 160, height: 146, rx: 6,
        fill: liq.color
      }));
      s.appendChild(svg.el('line', {
        x1: 12, y1: 72, x2: 176, y2: 72, stroke: liq.stroke, 'stroke-width': 2.5
      }));

      /* Block strictly positioned by submergedFraction (height = 52 px) */
      var bh = 52;
      var bw = 72;
      var bx = 58;
      var by = isFloat ? Math.round(72 - bh * (1 - frac)) : 162;
      s.appendChild(svg.el('rect', {
        x: bx, y: by, width: bw, height: bh, rx: 5,
        fill: obj.color, stroke: '#0f172a', 'stroke-width': 2
      }));

      var bTxt = svg.el('text', {
        x: bx + bw / 2, y: by + bh / 2 + 6, 'text-anchor': 'middle',
        'font-size': 17, 'font-weight': 700, fill: '#ffffff'
      });
      bTxt.textContent = Math.round(frac * 100) + '%';
      s.appendChild(bTxt);

      /* Right data panel */
      s.appendChild(svg.el('rect', {
        x: 186, y: 16, width: 184, height: 204, rx: 10,
        fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.5
      }));

      var lines = [
        'V = ' + state.volume + ' cm³',
        'P = ' + P + ' N',
        'F_A max = ' + FAfull + ' N',
        'F_A = ' + FA + ' N',
        isFloat ? 'NỔI / FLOATS' : 'CHÌM / SINKS'
      ];
      lines.forEach(function (txt, idx) {
        var el = svg.el('text', {
          x: 196, y: 48 + idx * 36, 'font-size': idx === 4 ? 18 : 17,
          'font-weight': idx === 4 ? 800 : 600,
          fill: idx === 4 ? (isFloat ? '#15803d' : '#dc2626') : '#0f172a'
        });
        el.textContent = txt;
        s.appendChild(el);
      });

      stageEl.appendChild(s);

      infoEl.appendChild(bi({
        vi: (isFloat ? 'Vật nổi (' + Math.round(frac * 100) + '% thể tích chìm trong chất lỏng)' : 'Vật chìm xuống đáy vì P > F_A') +
            ' — P = ' + P + ' N, F_A khi chìm hoàn toàn = ' + FAfull + ' N.',
        en: (isFloat ? 'Object floats (' + Math.round(frac * 100) + '% submerged)' : 'Object sinks because P > F_A') +
            ' — P = ' + P + ' N, full-submersion F_A = ' + FAfull + ' N.'
      }));

      /* Liquid selector */
      var row1 = h('div', { className: 'kl-row' });
      row1.appendChild(bi({ vi: 'Chất lỏng:', en: 'Liquid:' }));
      Object.keys(LIQUIDS).forEach(function (k) {
        var btn = h('button', { type: 'button', className: 'kl-btn' + (state.liquid === k ? ' is-active' : '') });
        btn.appendChild(bi({ vi: LIQUIDS[k].vi, en: LIQUIDS[k].en }));
        btn.addEventListener('click', function () { update({ liquid: k }); });
        row1.appendChild(btn);
      });
      ctrlEl.appendChild(row1);

      /* Object selector */
      var row2 = h('div', { className: 'kl-row' });
      row2.appendChild(bi({ vi: 'Vật mẫu:', en: 'Object:' }));
      Object.keys(OBJECTS).forEach(function (k) {
        var btn = h('button', { type: 'button', className: 'kl-btn' + (state.object === k ? ' is-active' : '') });
        btn.appendChild(bi({ vi: OBJECTS[k].vi, en: OBJECTS[k].en }));
        btn.addEventListener('click', function () { update({ object: k }); });
        row2.appendChild(btn);
      });
      ctrlEl.appendChild(row2);

      /* Volume selector */
      var row3 = h('div', { className: 'kl-row' });
      row3.appendChild(bi({ vi: 'Thể tích V:', en: 'Volume V:' }));
      [50, 100, 200].forEach(function (v) {
        var btn = h('button', { type: 'button', className: 'kl-btn' + (state.volume === v ? ' is-active' : '') }, v + ' cm³');
        btn.addEventListener('click', function () { update({ volume: v }); });
        row3.appendChild(btn);
      });
      ctrlEl.appendChild(row3);
    }

    render();
  }

  widget.model = {
    LIQUIDS: LIQUIDS,
    OBJECTS: OBJECTS,
    buoyant: buoyant,
    weight: weight,
    floats: floats,
    submergedFraction: submergedFraction,
    tasksDone: tasksDone
  };

  KL.registerWidget('p8-buoyancy/float-sink', widget);
})(typeof window === 'undefined' ? globalThis : window);
