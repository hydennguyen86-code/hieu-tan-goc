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

  /* Weight P = 10 * D_obj * V (N), with V in cm³ (g ≈ 10 N/kg). */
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
    var T = KL.svg.t;
    var state = {
      liquid: 'water',
      object: null,          // nothing is in the tank until a block is chosen
      volume: 150,
      sawFloat: false,
      sawSink: false,
      plasticInOil: false,
      plasticInWater: false
    };
    var reported = {};
    var ALT = KL.i18n.plain({ vi: 'Bể chất lỏng và khối đang chọn, vẽ đúng phần chìm', en: 'A tank of liquid with the chosen block, submerged part to scale' });

    function checkTasks() {
      if (!state.object) return;
      if (floats(OBJECTS[state.object].D, LIQUIDS[state.liquid].D)) state.sawFloat = true;
      else state.sawSink = true;
      if (state.object === 'plastic' && state.liquid === 'oil') state.plasticInOil = true;
      if (state.object === 'plastic' && state.liquid !== 'oil' && state.plasticInOil) state.plasticInWater = true;   // oil first, then water
      tasksDone(state).forEach(function (id) {
        if (reported[id]) return;
        reported[id] = true;
        ctx.done(id);
      });
    }

    function comma(n) { return String(n).replace('.', ','); }

    /* What the tank shows now. A block floating at rest has F_A = P exactly; a sunk one has F_A of its whole volume. */
    function reading() {
      var liq = LIQUIDS[state.liquid], obj = OBJECTS[state.object], up = floats(obj.D, liq.D), P = weight(obj.D, state.volume), full = buoyant(liq.d, state.volume);
      var pct = 100 * obj.D / liq.D;
      return { up: up, P: P, full: full, FA: up ? P : full, frac: submergedFraction(obj.D, liq.D), pct: (Number.isInteger(pct) ? '= ' : '≈ ') + Math.round(pct) + '%' };
    }

    /* Liquid surface at y = 86. Block: 60 px high, V / 2 px wide, so its area grows with V and the part under water is to scale. */
    function picture() {
      var liq = LIQUIDS[state.liquid], s = '<svg viewBox="0 0 400 282" xmlns="http://www.w3.org/2000/svg" class="kl-svg" role="img" aria-label="' + ALT + '">';
      function line(y, vi, en, fill) { return T(188, y, vi, en, { size: 23, anchor: 'start', weight: 700, fill: fill || '#0f172a' }); }
      s += '<rect x="10" y="12" width="160" height="260" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="2.5"/><rect x="11.5" y="86" width="157" height="184.5" fill="' + liq.color + '"/>' +
        '<line class="surface" x1="10" y1="86" x2="170" y2="86" stroke="' + liq.stroke + '" stroke-width="2.5"/>' +
        '<rect x="178" y="12" width="218" height="260" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' + line(38, 'V = ' + state.volume + ' cm³', 'V = ' + state.volume + ' cm³');
      if (state.object) {
        var r = reading(), w = state.volume / 2;
        s += '<rect class="block" x="' + (90 - w / 2) + '" y="' + (r.up ? 86 - 60 * (1 - r.frac) : 210).toFixed(1) + '" width="' + w + '" height="60" rx="4" fill="' + OBJECTS[state.object].color + '" stroke="#0f172a" stroke-width="2"/>' +
          line(74, 'P = ' + comma(r.P) + ' N', 'P = ' + r.P + ' N', '#dc2626') + line(130, 'F_A = ' + comma(r.FA) + ' N', 'F_A = ' + r.FA + ' N', '#15803d') +
          (r.up ? line(186, 'NỔI YÊN', 'FLOATS AT REST') + line(240, 'Phần chìm ' + r.pct, 'Submerged ' + r.pct) : line(186, 'CHÌM', 'SINKS'));
      }
      return s + '</svg>';
    }

    /* The buttons are built once; draw() refreshes the picture, the message and the pressed states. */
    var figBox = h('div');
    var msg = h('div.wk-msg', { 'aria-live': 'polite' });
    var buttons = [];
    function group(vi, en, key, role, values, label) {
      return h('div.wk-group', null, [bi({ vi: vi, en: en }, 'div', 'wk-label'), h('div.wk-seg', null, values.map(function (v) {
        var el = h('button', { type: 'button', 'data-role': role, 'data-value': String(v), onclick: function () { state[key] = v; draw(); checkTasks(); } }, label(v));
        buttons.push({ el: el, key: key, v: v });
        return el;
      }))]);
    }
    function name(list) { return function (k) { return bi({ vi: list[k].vi, en: list[k].en }); }; }

    function draw() {
      var text = { vi: 'Chọn một vật để thả vào bể.', en: 'Choose an object to drop into the tank.' };
      if (state.object) {
        var r = reading();
        text = r.up ? {
          vi: 'Lúc chìm hẳn, F_A = ' + comma(r.full) + ' N lớn hơn P nên vật nổi lên. Vật nổi yên: F_A = P.',
          en: 'Fully under, F_A = ' + r.full + ' N is greater than P, so the object rises. Floating at rest: F_A = P.'
        } : {
          vi: 'Lúc chìm hẳn, F_A = ' + comma(r.full) + ' N. Vật chìm xuống đáy: P\u00a0>\u00a0F_A.',
          en: 'Fully under, F_A = ' + r.full + ' N. The object sinks to the bottom: P\u00a0>\u00a0F_A.'
        };
      }
      figBox.innerHTML = picture();
      KL.ui.clear(msg).appendChild(bi(text));
      buttons.forEach(function (b) { b.el.setAttribute('aria-pressed', state[b.key] === b.v ? 'true' : 'false'); });
    }

    host.appendChild(figBox);
    host.appendChild(msg);
    host.appendChild(h('div.wk-controls', null, [
      group('Vật mẫu', 'Object', 'object', 'object-btn', Object.keys(OBJECTS), name(OBJECTS)),
      group('Chất lỏng', 'Liquid', 'liquid', 'liquid-btn', Object.keys(LIQUIDS), name(LIQUIDS)),
      group('Thể tích V', 'Volume V', 'volume', 'vol-btn', [60, 150, 300], function (v) { return v + ' cm³'; })
    ]));
    draw();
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
