/* [Gemini] p8-thermal-energy/heat-lab — Mô phỏng chuyển động nhiệt phân tử và đo năng lượng nhiệt bằng joulemeter */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var INK = '#334155', RED = '#b91c1c', BLUE = '#1d4ed8';
  var START = 25, POWER = 21;   // assumed: a 21 W coil gives 1 260 J a minute; no heat loss
  var LEVEL = 70;               // drawn height of 100 g of water: 200 g is twice as high in the same cup

  /* Relative thermal motion speed index as temperature increases */
  function speedAt(tempC) {
    var t = Math.max(0, Math.min(100, tempC));
    return Math.round((8 + t * 0.24) * 10) / 10;
  }
  /** Arrow length on the picture: the change of speed is exaggerated so that a few degrees can be seen. */
  function arrowLength(tempC) { return 14 + (speedAt(tempC) - speedAt(START)) * 5.2; }

  /* Energy supplied in joules: power (W = J/s) * minutes * 60 */
  function heat(minutes, power) {
    var m = Math.max(0, minutes || 0);
    var p = Math.max(0, power || 0);
    return Math.round(m * 60 * p);
  }

  /* Temperature rise (°C) for water of mass (g) receiving energy (J), using ~4.2 J/(g·°C) */
  function tempRise(energy, mass) {
    if (!mass || mass <= 0) return 0;
    return Math.round((energy / (mass * 4.2)) * 10) / 10;
  }

  /** state: { mass, minutes, seen: { '100@1': true, … } } — seen lists the settings already looked at. */
  function tasksDone(state) {
    var out = {}, seen = state.seen || {};
    if (state.mass === 100 && state.minutes === 1) out['t-heat'] = true;
    if (state.minutes === 3) out['t-hot'] = true;
    if ([1, 2, 3].some(function (m) { return seen['100@' + m] && seen['200@' + m]; })) out['t-mass'] = true;
    return out;
  }

  function fmtVi(num) { return String(num).replace('.', ','); }
  function fmtSpace(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function values(state) {
    var E = heat(state.minutes, POWER), dT = tempRise(E, state.mass);
    return { E: E, dT: dT, temp: Math.round((START + dT) * 10) / 10 };
  }

  /* ---------- drawing ---------- */
  /* 6 molecules for each 100 g: place in the lower layer and direction of the arrow; the upper layer is the mirror image */
  var LAYER = [[46, 160, 1, 0.25], [92, 156, 0.4, 0.9], [134, 160, 0.45, 0.9], [44, 186, 0.8, -0.6], [88, 186, -1, -0.05], [134, 186, -1, 0]];
  function molecules(mass) {
    var low = LAYER.map(function (p) { return { x: p[0], y: p[1], dx: p[2], dy: p[3] }; });
    return mass === 200 ? low.concat(low.map(function (p) { return { x: 180 - p.x, y: p.y - LEVEL, dx: -p.dx, dy: p.dy }; })) : low;
  }
  function motionArrow(p, len) {
    var n = Math.sqrt(p.dx * p.dx + p.dy * p.dy), ux = p.dx / n, uy = p.dy / n, x = p.x + ux * len, y = p.y + uy * len;
    function f(v) { return v.toFixed(1); }
    return '<path class="motion" d="M' + p.x + ',' + p.y + ' L' + f(x) + ',' + f(y) + ' M' + f(x - 6 * ux + 4 * uy) + ',' + f(y - 6 * uy - 4 * ux) + ' L' + f(x) + ',' + f(y) + ' L' + f(x - 6 * ux - 4 * uy) + ',' + f(y - 6 * uy + 4 * ux) +
      '" fill="none" stroke="' + RED + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function label(x, y, vi, en, fill, size, anchor) { return S.t(x, y, vi, en, { size: size || 23, weight: 800, fill: fill || '#0f172a', anchor: anchor }); }
  function scaleY(t) { return 196 - (t - 20) * 7.5; }   // 20 °C at y = 196

  function picture(state) {
    var v = values(state), h = LEVEL * state.mass / 100, top = 212 - h, len = arrowLength(v.temp);
    var out = '<rect class="water" x="20" y="' + top + '" width="140" height="' + h + '" fill="' + (state.minutes ? '#ffedd5' : '#dbeafe') + '"/>' +
      '<path class="beaker" d="M20,58 V212 H160 V58" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
      /* the joulemeter sits in the wires of the coil: it measures the electrical energy supplied */
      '<path class="wire" d="M285,64 V46 H152 V204 M310,64 V32 H28 V204" fill="none" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<path class="coil" d="M28,204 L40,199 L52,208 L64,199 L76,208 L88,199 L100,208 L112,199 L124,208 L136,199 L152,204" fill="none" stroke="' + (state.minutes ? '#ea580c' : '#64748b') + '" stroke-width="3" stroke-linejoin="round"/>';
    molecules(state.mass).forEach(function (p) { out += motionArrow(p, len) + '<circle class="mol" cx="' + p.x + '" cy="' + p.y + '" r="7" fill="' + BLUE + '"/>'; });
    out += '<rect class="glass" x="178" y="58" width="14" height="150" rx="7" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect class="mercury" x="182" y="' + scaleY(v.temp).toFixed(2) + '" width="6" height="' + (210 - scaleY(v.temp)).toFixed(2) + '" fill="' + RED + '"/><circle class="bulb" cx="185" cy="212" r="10" fill="' + RED + '" stroke="' + INK + '" stroke-width="2.5"/>';
    [25, 30, 35].forEach(function (t) {
      out += '<line class="tick" x1="194" y1="' + scaleY(t) + '" x2="202" y2="' + scaleY(t) + '" stroke="' + INK + '" stroke-width="3"/>' + label(206, scaleY(t) + 7, t + ' °C', t + ' °C', '#475569', 21, 'start');
    });
    out += '<rect class="meter" x="270" y="64" width="124" height="86" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3"/>' +
      label(332, 94, 'Joulemeter', 'Joulemeter', '#1e3a8a', 21) + label(332, 134, fmtSpace(v.E) + ' J', fmtSpace(v.E) + ' J', '#0f172a', 26) +
      label(90, 246, state.mass + ' g nước', state.mass + ' g of water') + label(214, 246, fmtVi(v.temp) + ' °C', v.temp + ' °C', RED) +
      (state.minutes ? label(332, 246, 'Đun ' + state.minutes + ' phút', 'Heated ' + state.minutes + ' min', BLUE) : label(332, 246, 'Chưa đun', 'Not heated', BLUE));
    return S.card(out, 280).replace('<svg ', '<svg class="kl-svg" ');
  }
  function altText(state) {
    var v = values(state);
    return {
      vi: 'Bình có ' + state.mass + ' g nước và ' + molecules(state.mass).length + ' phân tử có mũi tên chuyển động; nhiệt kế chỉ ' + fmtVi(v.temp) + ' °C; joulemeter chỉ ' + fmtSpace(v.E) + ' J.',
      en: 'A flask with ' + state.mass + ' g of water and ' + molecules(state.mass).length + ' molecules with motion arrows; the thermometer shows ' + v.temp + ' °C; the joulemeter shows ' + fmtSpace(v.E) + ' J.'
    };
  }

  /* ---------- words ---------- */
  function reading(state) {
    var v = values(state), g = state.mass;
    if (!state.minutes) return { vi: 'Joulemeter: 0 J. ' + g + ' g nước đang ở 25 °C.', en: 'Joulemeter: 0 J. ' + g + ' g of water at 25 °C.' };
    return {
      vi: 'Joulemeter: ' + fmtSpace(v.E) + ' J. ' + g + ' g nước từ 25 °C lên ' + fmtVi(v.temp) + ' °C, nóng thêm ' + fmtVi(v.dT) + ' °C.',
      en: 'Joulemeter: ' + fmtSpace(v.E) + ' J. ' + g + ' g of water goes from 25 °C to ' + v.temp + ' °C, a rise of ' + v.dT + ' °C.'
    };
  }
  function message(state) {
    return state.minutes
      ? { vi: 'So độ dài mũi tên và số chỉ nhiệt kế với lúc chưa đun.', en: 'Compare the arrow lengths and the thermometer with before heating.' }
      : { vi: 'Chưa đun. Nhìn độ dài các mũi tên trước đã.', en: 'Not heated yet. Look at the arrow lengths first.' };
  }

  function heatLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, reported = {};
    var state = { minutes: 0, mass: 100, seen: {} };
    var scene = h('div', { role: 'img', 'data-role': 'scene' });
    var readout = h('p.wk-value', { 'aria-live': 'polite', 'data-role': 'reading' });
    var note = h('p.wk-msg', { 'data-role': 'message' });
    var buttons = [];

    function group(key, data, name, items) {
      return h('div.wk-seg', { role: 'group', 'aria-label': KL.i18n.plain(name) }, items.map(function (it) {
        var attrs = {
          type: 'button', 'aria-pressed': 'false',
          onclick: function () {
            state[key] = it.id;
            state.seen[state.mass + '@' + state.minutes] = true;
            draw();
            Object.keys(tasksDone(state)).forEach(function (id) {
              if (!reported[id]) { reported[id] = true; if (ctx && ctx.done) ctx.done(id); }
            });
          }
        };
        attrs['data-' + data] = String(it.id);
        var b = h('button.wk-btn', attrs, [bi({ vi: it.vi, en: it.en })]);
        buttons.push({ el: b, key: key, id: it.id });
        return b;
      }));
    }
    function draw() {
      scene.innerHTML = picture(state);
      scene.setAttribute('aria-label', KL.i18n.plain(altText(state)));
      buttons.forEach(function (b) { b.el.setAttribute('aria-pressed', state[b.key] === b.id ? 'true' : 'false'); });
      KL.ui.clear(readout); readout.appendChild(bi(reading(state)));
      KL.ui.clear(note); note.appendChild(bi(message(state)));
    }

    host.appendChild(scene);
    host.appendChild(h('div.wk-controls', null, [group('mass', 'mass', { vi: 'Lượng nước', en: 'Amount of water' }, [100, 200].map(function (g) { return { id: g, vi: g + ' g nước', en: g + ' g of water' }; }))]));
    host.appendChild(h('div.wk-controls', null, [group('minutes', 'min', { vi: 'Thời gian đun', en: 'Heating time' }, [0, 1, 2, 3].map(function (m) {
      return m ? { id: m, vi: 'Đun ' + m + ' phút', en: 'Heat ' + m + ' min' } : { id: 0, vi: 'Chưa đun', en: 'Not heated' };
    }))]));
    host.appendChild(readout);
    host.appendChild(note);
    host.appendChild(h('p.wk-label', { 'data-role': 'hint' }, [bi({
      vi: 'Mô phỏng: giả sử dây đốt 21 W, bỏ qua hao phí. Mũi tên vẽ phóng đại; mỗi 100 g nước vẽ 6 phân tử.',
      en: 'Simulation: assume a 21 W coil and no heat loss. The arrows are exaggerated; every 100 g of water is drawn with 6 molecules.'
    })]));
    draw();
  }

  heatLab.model = {
    START: START, POWER: POWER, speedAt: speedAt, arrowLength: arrowLength, heat: heat, tempRise: tempRise, tasksDone: tasksDone,
    values: values, molecules: molecules, picture: picture, scaleY: scaleY
  };

  KL.registerWidget('p8-thermal-energy/heat-lab', heatLab);
})(typeof window === 'undefined' ? globalThis : window);
