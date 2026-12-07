/* [Opus] s4-water widgets (Khoa học 4): "s4-water/water-lab".
 *
 * Two views, all buttons (no dragging):
 *   1. "temp":  a beaker of water and a thermometer. "Làm lạnh" / "Đun nóng" change the water temperature by 10 °C
 *               between -20 °C and 100 °C. Below 0 °C the water is ice, at 0 °C ice and liquid water are both there,
 *               above 0 °C it is liquid, at 100 °C it boils. Heating again at 100 °C keeps it at 100 °C and the water boils away.
 *               Mark 1 = water vapour just above the water (drawn as dashed rings: it cannot be seen),
 *               mark 2 = the white mist higher up (tiny drops of water that have condensed).
 *   2. "mix":   drop salt, sugar, sand or cooking oil into a cup of water and stir.
 *
 * Pure model (no DOM, unit-tested): KL.widgets['s4-water/water-lab'].model
 *   stateAt(t) -> 'solid' | 'mixed' | 'liquid' | 'boiling'
 *   change(from, to) -> 'melting' | 'freezing' | 'boiling' | null
 *   evaporation(t) -> 'none' | 'slow' | 'fast'
 *   start(), heat(s), cool(s)   (s = { temp, level }, level 0..5)
 *   dissolves(sub) -> boolean, result(sub) -> 'dissolved' | 'settles' | 'floats'
 *   beakerSvg(s), cupSvg(sub, step) -> SVG markup strings (also used by lesson.js for matching pictures)
 * Simplifications (said in the lesson's "model" callout): pure water at normal air pressure; ice that turns straight
 * into vapour is ignored; ice is drawn about 9% taller than the same water, as it really is.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var TMIN = -20, TMAX = 100, STEP = 10, LEVELS = 5, ROOM = 20, LEVEL_PX = 20;
  var SUBSTANCES = ['salt', 'sugar', 'sand', 'oil'];
  var RESULT = { salt: 'dissolved', sugar: 'dissolved', sand: 'settles', oil: 'floats' };
  var SUB_NAME = {
    salt: { vi: 'Muối', en: 'Salt' }, sugar: { vi: 'Đường', en: 'Sugar' },
    sand: { vi: 'Cát', en: 'Sand' }, oil: { vi: 'Dầu ăn', en: 'Cooking oil' }
  };
  var STATE_NAME = {
    solid: { vi: 'rắn (nước đá)', en: 'solid (ice)' },
    mixed: { vi: 'nước đá và nước lỏng', en: 'ice and liquid water' },
    liquid: { vi: 'lỏng', en: 'liquid' },
    boiling: { vi: 'lỏng, đang sôi', en: 'liquid, boiling' }
  };

  /* ---------------------------------------------------------------- drawing (strings, no DOM) */
  var WATER = '#7dd3fc', GLASS = '#475569', ICE = '#e0f2fe', ICE_LINE = '#38bdf8', VAP = '#64748b';
  function n1(v) { return +v.toFixed(1); }
  /** dashed ring = water vapour (invisible); one class="vap" per ring */
  function vap(x, y, r) { return '<circle class="vap" cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + (r || 6) + '" fill="none" stroke="' + VAP + '" stroke-width="2.5" stroke-dasharray="4 3"/>'; }
  /** white puffy cloud = mist (tiny drops of liquid water) */
  function mist(cx, cy, w) {
    var s = '<g class="mist">', k = w / 100;
    [[-34, 6, 18], [-14, -6, 22], [10, -8, 22], [32, 4, 18], [0, 10, 20], [-24, 14, 14], [24, 14, 14]].forEach(function (p) {
      s += '<circle cx="' + n1(cx + p[0] * k) + '" cy="' + n1(cy + p[1] * k) + '" r="' + n1(p[2] * k) + '" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    });
    [[-34, 6, 16], [-14, -6, 20], [10, -8, 20], [32, 4, 16], [0, 10, 18], [-24, 14, 12], [24, 14, 12]].forEach(function (p) {
      s += '<circle cx="' + n1(cx + p[0] * k) + '" cy="' + n1(cy + p[1] * k) + '" r="' + n1(p[2] * k) + '" fill="#ffffff"/>';
    });
    return s + '</g>';
  }
  function flame(x, y, s) {
    s = s || 1;
    return '<path d="M' + x + ',' + y + ' C' + n1(x - 12 * s) + ',' + n1(y - 10 * s) + ' ' + n1(x - 8 * s) + ',' + n1(y - 22 * s) + ' ' + x + ',' + n1(y - 30 * s) +
      ' C' + n1(x + 8 * s) + ',' + n1(y - 22 * s) + ' ' + n1(x + 12 * s) + ',' + n1(y - 10 * s) + ' ' + x + ',' + y + ' Z" fill="#f97316" stroke="#c2410c" stroke-width="2"/>' +
      '<path d="M' + x + ',' + n1(y - 2) + ' C' + n1(x - 5 * s) + ',' + n1(y - 8 * s) + ' ' + n1(x - 3 * s) + ',' + n1(y - 14 * s) + ' ' + x + ',' + n1(y - 18 * s) +
      ' C' + n1(x + 3 * s) + ',' + n1(y - 14 * s) + ' ' + n1(x + 5 * s) + ',' + n1(y - 8 * s) + ' ' + x + ',' + n1(y - 2) + ' Z" fill="#fde047"/>';
  }
  function snowflake(x, y, r) {
    var s = '<g class="snow" stroke="#2563eb" stroke-width="3" stroke-linecap="round">';
    for (var i = 0; i < 3; i++) {
      var a = i * Math.PI / 3, dx = Math.cos(a) * r, dy = Math.sin(a) * r;
      s += '<line x1="' + n1(x - dx) + '" y1="' + n1(y - dy) + '" x2="' + n1(x + dx) + '" y2="' + n1(y + dy) + '"/>';
    }
    return s + '</g>';
  }
  function badge(x, y, k) {
    return '<circle cx="' + x + '" cy="' + y + '" r="16" fill="#1e293b"/><text x="' + x + '" y="' + (y + 8) + '" text-anchor="middle" font-size="22" font-weight="800" fill="#ffffff">' + k + '</text>';
  }
  /** a glass vessel with straight sloping sides: top width wt, bottom width wb, height h, bottom at y = b. half(y) = half width at height y */
  function vessel(cx, b, wt, wb, h) {
    return {
      half: function (y) { return wb / 2 + (wt - wb) / 2 * (y / h); },
      body: function (y0, y1, fill, opacity, cls) {   // band between heights y0 < y1 above the bottom, inside the glass
        var a = this.half(y0) - 3, c = this.half(y1) - 3;
        return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="M' + n1(cx - a) + ',' + n1(b - y0) + ' L' + n1(cx + a) + ',' + n1(b - y0) + ' L' + n1(cx + c) + ',' + n1(b - y1) +
          ' L' + n1(cx - c) + ',' + n1(b - y1) + ' Z" fill="' + fill + '"' + (opacity != null ? ' fill-opacity="' + opacity + '"' : '') + '/>';
      },
      outline: function () {
        return '<path class="vessel" d="M' + n1(cx - wt / 2 - 4) + ',' + (b - h) + ' L' + n1(cx - wt / 2) + ',' + (b - h + 4) + ' L' + n1(cx - wb / 2) + ',' + b + ' L' + n1(cx + wb / 2) + ',' + b +
          ' L' + n1(cx + wt / 2) + ',' + (b - h + 4) + ' L' + n1(cx + wt / 2 + 4) + ',' + (b - h) + '" fill="none" stroke="' + GLASS + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>';
      }
    };
  }

  /* Beaker scene, viewBox 0 0 400 260. Thermometer on the left, beaker on the right. */
  var BK = { cx: 255, b: 214, wt: 156, wb: 136, h: 130 };
  function thermoY(t) { return 204 - (t - TMIN) * 1.5; }   // -20 °C -> 204, 0 °C -> 174, 100 °C -> 24
  function beakerSvg(st) {
    var t = st.temp, L = st.level, state = model.stateAt(t), s = '', i;
    var bg = t <= 0 ? '#eff6ff' : (t > ROOM ? '#fff7ed' : '#f8fafc');
    s += '<rect width="400" height="260" rx="16" fill="' + bg + '"/>';
    /* thermometer */
    var ty = n1(thermoY(t));
    s += '<rect x="36" y="14" width="20" height="214" rx="10" fill="#ffffff" stroke="' + GLASS + '" stroke-width="3"/>';
    s += '<rect class="mercury" x="41" y="' + ty + '" width="10" height="' + n1(226 - ty) + '" fill="#ef4444"/>';
    s += '<circle cx="46" cy="228" r="16" fill="#ef4444" stroke="' + GLASS + '" stroke-width="3"/>';
    for (var d = TMIN; d <= TMAX; d += STEP) {
      var big = d === 0 || d === 100;
      s += '<line x1="56" y1="' + thermoY(d) + '" x2="' + (big ? 70 : 63) + '" y2="' + thermoY(d) + '" stroke="' + GLASS + '" stroke-width="' + (big ? 3 : 2) + '"/>';
    }
    s += '<text x="74" y="' + (thermoY(100) + 8) + '" font-size="22" font-weight="800" fill="#b91c1c">100 °C</text>';
    s += '<text x="74" y="' + (thermoY(0) + 8) + '" font-size="22" font-weight="800" fill="#1d4ed8">0 °C</text>';
    /* heat or cold around the beaker */
    if (t > ROOM && L > 0) s += '<rect x="178" y="218" width="154" height="6" rx="3" fill="#334155"/>' + flame(225, 252) + flame(255, 254, 1.1) + flame(285, 252);
    if (t <= 0) s += snowflake(162, 116, 12) + snowflake(356, 150, 12) + snowflake(356, 206, 10);
    /* contents */
    var V = vessel(BK.cx, BK.b, BK.wt, BK.wb, BK.h), px = L * LEVEL_PX, top = BK.b - px;
    if (L > 0) {
      if (state === 'solid') {
        var ih = n1(px * 1.09);   // ice takes a little more room than the same water
        s += V.body(3, ih, ICE, null, 'ice-block');
        s += '<path d="M' + (BK.cx - 40) + ',' + n1(BK.b - ih + 18) + ' l22,26 l-8,22 M' + (BK.cx + 30) + ',' + n1(BK.b - ih + 30) + ' l-16,24" fill="none" stroke="' + ICE_LINE + '" stroke-width="2.5" stroke-linecap="round"/>';
        s += '<path d="M' + (BK.cx - 52) + ',' + n1(BK.b - ih + 10) + ' l0,26 M' + (BK.cx + 48) + ',' + n1(BK.b - ih + 12) + ' l0,18" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>';
        s += '<line x1="' + n1(BK.cx - V.half(ih) + 3) + '" y1="' + n1(BK.b - ih) + '" x2="' + n1(BK.cx + V.half(ih) - 3) + '" y2="' + n1(BK.b - ih) + '" stroke="' + ICE_LINE + '" stroke-width="3"/>';
      } else {
        s += V.body(3, px, WATER, 0.7, 'water');
        if (state === 'boiling') {
          var waves = Math.floor((2 * V.half(px) - 8) / 24), wave = '';
          for (i = 0; i < waves; i++) wave += i ? ' t24,0' : ' q12,-7 24,0';
          s += '<path d="M' + n1(BK.cx - waves * 12) + ',' + top + wave + '" fill="none" stroke="#0369a1" stroke-width="3"/>';
          [[-40, 20, 7], [-10, 40, 5], [22, 18, 6], [44, 52, 4], [-48, 62, 4], [0, 76, 6], [30, 84, 4], [-24, 30, 4]].forEach(function (p) {
            if (p[1] + p[2] < px - 4) s += '<circle class="bubble" cx="' + (BK.cx + p[0]) + '" cy="' + (top + p[1]) + '" r="' + p[2] + '" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>';
          });
        } else {
          s += '<line x1="' + n1(BK.cx - V.half(px) + 3) + '" y1="' + top + '" x2="' + n1(BK.cx + V.half(px) - 3) + '" y2="' + top + '" stroke="#0369a1" stroke-width="3"/>';
        }
        if (state === 'mixed') {   // floating chunks of ice: most of each chunk is under the surface
          [[-46, 30], [-6, 34], [34, 28]].forEach(function (c) {
            s += '<rect class="ice" x="' + (BK.cx + c[0] - c[1] / 2) + '" y="' + (top - 5) + '" width="' + c[1] + '" height="26" rx="5" fill="' + ICE + '" stroke="' + ICE_LINE + '" stroke-width="2.5"/>';
          });
        }
      }
      /* evaporation: dashed rings above the surface; boiling: many rings, then the white mist higher up */
      var ev = model.evaporation(t);
      if (ev === 'slow') {
        var few = t >= 50 ? [[-30, 14], [14, 26], [40, 12], [-6, 34]] : [[-22, 16], [24, 28]];
        few.forEach(function (p) { s += vap(BK.cx + p[0], top - p[1]); });
      } else if (ev === 'fast') {
        [[-54, 10], [-26, 20], [4, 8], [32, 22], [56, 12], [-40, 34], [-10, 40], [20, 36], [46, 38]].forEach(function (p) { s += vap(BK.cx + p[0], top - p[1]); });
        var my = Math.min(34, top - 80);
        s += mist(BK.cx, my, 110);
        s += badge(362, top - 24, 1) + '<path d="M347,' + (top - 24) + ' L' + (BK.cx + 64) + ',' + (top - 24) + '" stroke="#1e293b" stroke-width="2" stroke-dasharray="3 3"/>';
        s += badge(362, my, 2) + '<path d="M347,' + my + ' L' + (BK.cx + 60) + ',' + my + '" stroke="#1e293b" stroke-width="2" stroke-dasharray="3 3"/>';
      }
    }
    s += V.outline();
    return '<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  }

  /* Cup scene for the dissolving view, viewBox 0 0 400 240. step 0 = plain water, 1 = just added, 2 = stirred and left to stand */
  var CUP = { cx: 200, b: 214, wt: 180, wb: 150, h: 160, water: 120 };
  function grainsAt(list, sub) {
    return list.map(function (p) {
      if (sub === 'sand') return '<circle class="grain" cx="' + n1(p[0]) + '" cy="' + n1(p[1]) + '" r="3.5" fill="#d97706" stroke="#92400e" stroke-width="1.2"/>';
      var w = sub === 'sugar' ? 6 : 5;
      return '<rect class="grain" x="' + n1(p[0] - w / 2) + '" y="' + n1(p[1] - w / 2) + '" width="' + w + '" height="' + w + '"' + (sub === 'sugar' ? ' transform="rotate(45 ' + n1(p[0]) + ' ' + n1(p[1]) + ')"' : '') +
        ' fill="#ffffff" stroke="#64748b" stroke-width="1.2"/>';
    }).join('');
  }
  function pile(cx, b, n, w) {   // n grains in a low heap on the bottom, w wide
    var out = [], row = 0, k = 0;
    while (k < n) {
      var inRow = Math.max(2, Math.round(w / 7) - row);
      for (var i = 0; i < inRow && k < n; i++, k++) out.push([cx - (inRow - 1) * 4 + i * 8, b - 6 - row * 6]);
      row++;
    }
    return out;
  }
  function cupSvg(sub, step) {
    var V = vessel(CUP.cx, CUP.b, CUP.wt, CUP.wb, CUP.h), top = CUP.b - CUP.water, s = '';
    s += '<rect width="400" height="240" rx="16" fill="#f8fafc"/>';
    s += V.body(3, CUP.water, '#bae6fd', 0.75, 'water');
    if (sub && step === 1) {
      if (sub === 'oil') {
        s += '<ellipse class="oil" cx="160" cy="' + (top - 1) + '" rx="26" ry="6" fill="#facc15" stroke="#a16207" stroke-width="2"/>' +
          '<ellipse class="oil" cx="222" cy="' + top + '" rx="34" ry="7" fill="#facc15" stroke="#a16207" stroke-width="2"/>';
      } else {
        var n = sub === 'sand' ? 30 : 18;
        s += grainsAt(pile(CUP.cx, CUP.b - 2, n, 70), sub);
        s += grainsAt([[188, top + 30], [212, top + 50], [196, top + 74], [206, top + 14]], sub);   // still falling
      }
    }
    if (sub && step === 2) {
      if (sub === 'sand') {
        s += V.body(3, 14, '#d97706', 0.85, 'sand-layer');
        s += grainsAt([[150, CUP.b - 15], [176, CUP.b - 16], [204, CUP.b - 15], [230, CUP.b - 16], [254, CUP.b - 15]], 'sand');
      } else if (sub === 'oil') {
        s += V.body(CUP.water - 12, CUP.water, '#facc15', 0.95, 'oil');
      }
      /* the spoon resting in the cup */
      s += '<path d="M268,34 L222,196" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/><ellipse cx="220" cy="202" rx="9" ry="6" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>';
    }
    s += '<line x1="' + n1(CUP.cx - V.half(CUP.water) + 3) + '" y1="' + top + '" x2="' + n1(CUP.cx + V.half(CUP.water) - 3) + '" y2="' + top + '" stroke="#0369a1" stroke-width="3"/>';
    s += V.outline();
    return '<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  }

  /* ---------------------------------------------------------------- model */
  var model = {
    TMIN: TMIN, TMAX: TMAX, STEP: STEP, LEVELS: LEVELS, ROOM: ROOM, SUBSTANCES: SUBSTANCES,
    SUB_NAME: SUB_NAME, STATE_NAME: STATE_NAME,
    /** State of pure water at normal air pressure: below 0 °C ice; exactly 0 °C ice and liquid together; above 0 °C liquid; 100 °C boils. */
    stateAt: function (t) {
      if (typeof t !== 'number' || !isFinite(t)) throw new Error('temperature must be a number');
      return t < 0 ? 'solid' : t === 0 ? 'mixed' : t < 100 ? 'liquid' : 'boiling';
    },
    /** Name of the change of state when the temperature goes from a to b (null when the state does not change). */
    change: function (a, b) {
      var sa = model.stateAt(a), sb = model.stateAt(b);
      if (b > a) {
        if ((sa === 'solid' || sa === 'mixed') && sb !== 'solid') return 'melting';
        if (sb === 'boiling' && sa !== 'boiling') return 'boiling';
      } else if (b < a) {
        if ((sa === 'liquid' || sa === 'boiling' || sa === 'mixed') && (sb === 'mixed' || sb === 'solid')) return 'freezing';
      }
      return null;
    },
    /** Liquid water evaporates at any temperature (slowly); boiling water turns to vapour fast. Ice: not shown in this model. */
    evaporation: function (t) {
      var s = model.stateAt(t);
      return s === 'solid' ? 'none' : s === 'boiling' ? 'fast' : 'slow';
    },
    start: function () { return { temp: ROOM, level: LEVELS }; },
    /** Heat by one step; at 100 °C the temperature stays at 100 °C and one level of water boils away instead. */
    heat: function (s) {
      if (s.level <= 0) return { temp: s.temp, level: 0 };
      if (s.temp < TMAX) return { temp: Math.min(TMAX, s.temp + STEP), level: s.level };
      return { temp: TMAX, level: s.level - 1 };
    },
    cool: function (s) {
      if (s.level <= 0) return { temp: s.temp, level: 0 };
      return { temp: Math.max(TMIN, s.temp - STEP), level: s.level };
    },
    dissolves: function (sub) {
      if (!Object.prototype.hasOwnProperty.call(RESULT, sub)) throw new Error('unknown substance ' + sub);
      return RESULT[sub] === 'dissolved';
    },
    result: function (sub) {
      if (!Object.prototype.hasOwnProperty.call(RESULT, sub)) throw new Error('unknown substance ' + sub);
      return RESULT[sub];
    },
    beakerSvg: beakerSvg,
    cupSvg: cupSvg,
    /* small drawing helpers shared with lesson.js so the pictures match the lab */
    draw: { vap: vap, mist: mist, flame: flame, snowflake: snowflake, vessel: vessel, grains: grainsAt, pile: pile }
  };

  function deg(t) { return (t < 0 ? '−' + (-t) : String(t)) + ' °C'; }

  /* ---------------------------------------------------------------- widget */
  function waterLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    var st = { view: 'temp', w: model.start(), prev: null, sub: null, step: 0 };
    KL.ui.addStyle('s4-water', '.sw4-lab .wk-btn,.sw4-lab .wk-seg button{min-height:48px;font-size:1rem;padding:.35rem .9rem}' +
      '.sw4-pane[hidden]{display:none}.sw4-row{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:.6rem}.sw4-lab .wk-btn:disabled{opacity:.35;cursor:not-allowed}' +
      '.sw4-lab .sw4-fig{max-width:520px;margin:0 auto}');
    var wrap = h('div.sw4-lab');
    host.appendChild(wrap);

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }
    function svgBox(markup, alt) {
      var div = h('div.sw4-fig', { role: 'img', 'aria-label': KL.i18n.plain(alt) });
      div.innerHTML = markup;
      var svg = div.firstChild;
      if (svg && svg.setAttribute) { svg.setAttribute('class', 'kl-svg'); svg.setAttribute('aria-hidden', 'true'); }
      return div;
    }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn trò', en: 'Choose a game' }, [
      { value: 'temp', label: { vi: '1. Nóng và lạnh', en: '1. Hot and cold' } },
      { value: 'mix', label: { vi: '2. Thả vào nước', en: '2. Drop into water' } }
    ], function () { return st.view; }, function (v) { st.view = v; show(); }, 'view')]));

    /* ---------- view 1: temperature ---------- */
    var tempPane = h('div.sw4-pane'), tempFig = h('div'), tempOut = h('div.wk-readout', { 'data-role': 'temp-out' });
    var tempMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var coolBtn = h('button.wk-btn', { type: 'button', 'data-role': 'cool', onclick: function () { go(model.cool(st.w)); } });
    var heatBtn = h('button.wk-btn', { type: 'button', 'data-role': 'heat', onclick: function () { go(model.heat(st.w)); } });
    var resetBtn = h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () { st.prev = null; st.w = model.start(); drawTemp(null); } },
      bi({ vi: 'Đổ nước mới', en: 'Fresh water' }));
    tempPane.appendChild(tempFig);
    tempPane.appendChild(h('div.sw4-row', null, [coolBtn, heatBtn, resetBtn]));
    tempPane.appendChild(tempOut); tempPane.appendChild(tempMsg);

    function go(next) {
      var ch = model.change(st.w.temp, next.temp), boiledAway = next.level < st.w.level;
      st.prev = st.w; st.w = next;
      drawTemp(ch, boiledAway);
    }
    function drawTemp(ch, boiledAway) {
      var w = st.w, state = model.stateAt(w.temp);
      KL.ui.clear(tempFig).appendChild(svgBox(model.beakerSvg(w), { vi: 'Cốc nước và nhiệt kế chỉ ' + deg(w.temp), en: 'A beaker of water and a thermometer at ' + deg(w.temp) }));
      KL.ui.clear(coolBtn).appendChild(bi({ vi: 'Làm lạnh −10 °C', en: 'Cool −10 °C' }));
      KL.ui.clear(heatBtn).appendChild(bi(w.temp >= model.TMAX ? { vi: 'Đun tiếp', en: 'Keep heating' } : { vi: 'Đun nóng +10 °C', en: 'Heat +10 °C' }));
      coolBtn.disabled = w.level <= 0 || w.temp <= model.TMIN;
      heatBtn.disabled = w.level <= 0;
      KL.ui.clear(tempOut);
      tempOut.appendChild(bi({ vi: 'Nhiệt độ: ' + deg(w.temp), en: 'Temperature: ' + deg(w.temp) }, 'span', 'wk-value'));
      if (w.level > 0) tempOut.appendChild(bi({ vi: 'Thể: ' + STATE_NAME[state].vi, en: 'State: ' + STATE_NAME[state].en }, 'span', 'wk-value'));
      var msg;
      if (w.level <= 0) msg = { vi: 'Nước đã bay hơi hết, cốc rỗng. Bấm “Đổ nước mới” để làm lại.', en: 'All the water has turned into vapour. The beaker is empty. Press “Fresh water” to start again.' };
      else if (boiledAway) msg = { vi: 'Nước sôi vẫn giữ ở 100 °C nhưng cạn dần, vì nước đang biến thành hơi nước bay đi.', en: 'Boiling water stays at 100 °C, but there is less and less. The water is turning into vapour.' };
      else if (state === 'boiling') msg = { vi: 'Nước sôi, sủi bọt to. Chỗ số 1 là hơi nước, mắt không nhìn thấy. Chỗ số 2 là làn trắng, gồm những giọt nước li ti.', en: 'The water boils with big bubbles. Mark 1 is water vapour: you cannot see it. Mark 2 is the white mist: tiny drops of water.' };
      else if (state === 'solid') msg = ch === 'freezing'
        ? { vi: 'Nước đã đông đặc thành nước đá ở thể rắn. Nước đá giữ nguyên hình dạng, không chảy.', en: 'The water froze into ice, a solid. Ice keeps its shape and does not flow.' }
        : { vi: 'Nước đá ở thể rắn. Dưới 0 °C, nước vẫn là nước đá.', en: 'Ice, a solid. Below 0 °C, the water stays ice.' };
      else if (state === 'mixed') msg = ch === 'melting'
        ? { vi: 'Đến 0 °C, nước đá bắt đầu nóng chảy. Lúc này có cả nước đá và nước lỏng.', en: 'At 0 °C the ice starts to melt. Now there is ice and liquid water.' }
        : { vi: 'Đến 0 °C, nước bắt đầu đông đặc. Lúc này có cả nước lỏng và nước đá.', en: 'At 0 °C the water starts to freeze. Now there is liquid water and ice.' };
      else if (ch === 'melting') msg = { vi: 'Nước đá đã nóng chảy hết thành nước lỏng. Nước lỏng chảy theo hình cái cốc.', en: 'The ice has melted into liquid water. The liquid takes the shape of the beaker.' };
      else msg = w.temp >= 50
        ? { vi: 'Nước nóng bay hơi nhanh hơn. Các vòng nét đứt chỉ hơi nước, chứ thật ra mắt không nhìn thấy.', en: 'Hot water evaporates faster. The dashed rings are water vapour; really, you cannot see it.' }
        : { vi: 'Nước đang ở thể lỏng. Dù không sôi, mặt nước vẫn bay hơi chậm. Các vòng nét đứt là hơi nước.', en: 'Liquid water. It still evaporates slowly from the top, even without boiling. The dashed rings are vapour.' };
      KL.ui.clear(tempMsg).appendChild(bi(msg));
      if (w.level > 0 && state === 'solid') ctx.done('freeze');
      if (ch === 'melting') ctx.done('melt');
      if (w.level > 0 && state === 'boiling') ctx.done('boil');
    }

    /* ---------- view 2: drop things into water ---------- */
    var mixPane = h('div.sw4-pane'), mixFig = h('div'), mixMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'mix-msg' });
    var stirBtn = h('button.wk-btn', { type: 'button', 'data-role': 'stir', onclick: function () { if (st.sub && st.step === 1) { st.step = 2; drawMix(); } } },
      bi({ vi: 'Khuấy đều', en: 'Stir well' }));
    var newBtn = h('button.wk-btn', { type: 'button', 'data-role': 'new-cup', onclick: function () { st.sub = null; st.step = 0; KL.ui.clear(subSegHolder).appendChild(makeSubSeg()); drawMix(); } },
      bi({ vi: 'Cốc nước mới', en: 'New cup of water' }));
    function makeSubSeg() {
      return seg({ vi: 'Thả gì vào cốc nước?', en: 'What goes into the water?' }, SUBSTANCES.map(function (k) { return { value: k, label: SUB_NAME[k] }; }),
        function () { return st.sub; }, function (v) { st.sub = v; st.step = 1; drawMix(); }, 'substance');
    }
    var subSegHolder = h('div', null, makeSubSeg());
    mixPane.appendChild(mixFig);
    mixPane.appendChild(h('div.sw4-row', null, [subSegHolder]));
    mixPane.appendChild(h('div.sw4-row', null, [stirBtn, newBtn]));
    mixPane.appendChild(mixMsg);

    function drawMix() {
      var sub = st.sub, step = st.step;
      KL.ui.clear(mixFig).appendChild(svgBox(model.cupSvg(sub, step), { vi: 'Cốc nước', en: 'A cup of water' }));
      stirBtn.disabled = !(sub && step === 1);
      var name = sub ? SUB_NAME[sub] : null, msg;
      if (!sub) msg = { vi: 'Con chọn một thứ thả vào cốc nước, rồi bấm “Khuấy đều”.', en: 'Choose something to drop into the water, then press “Stir well”.' };
      else if (step === 1) msg = sub === 'oil'
        ? { vi: 'Dầu ăn nổi lên mặt nước. Giờ con bấm “Khuấy đều” xem sao.', en: 'The oil floats on top of the water. Now press “Stir well”.' }
        : { vi: name.vi + ' rơi xuống đáy cốc. Giờ bấm “Khuấy đều” xem sao.', en: name.en + ' sinks to the bottom. Now press “Stir well”.' };
      else if (sub === 'salt') msg = { vi: 'Muối tan hết, không còn thấy hạt nào. Nhưng nước có vị mặn, vì muối vẫn ở trong nước.', en: 'The salt dissolved. You cannot see any grains. But the water tastes salty, because the salt is still in it.' };
      else if (sub === 'sugar') msg = { vi: 'Đường tan hết, không còn thấy hạt nào. Nhưng nước có vị ngọt, vì đường vẫn ở trong nước.', en: 'The sugar dissolved. You cannot see any grains. But the water tastes sweet, because the sugar is still in it.' };
      else if (sub === 'sand') msg = { vi: 'Khuấy xong để yên một lúc, cát lắng xuống đáy. Nước không hoà tan cát.', en: 'Stir, then wait a moment: the sand settles at the bottom. Water does not dissolve sand.' };
      else msg = { vi: 'Khuấy xong để yên một lúc, dầu ăn lại nổi lên thành một lớp. Nước không hoà tan dầu ăn.', en: 'Stir, then wait a moment: the oil floats up again as a layer. Water does not dissolve oil.' };
      KL.ui.clear(mixMsg).appendChild(bi(msg));
      if (sub && step === 2) ctx.done(model.dissolves(sub) ? 'dissolve' : 'not-dissolve');
    }

    wrap.appendChild(tempPane); wrap.appendChild(mixPane);
    function show() {
      tempPane.hidden = st.view !== 'temp'; mixPane.hidden = st.view !== 'mix';
      if (st.view === 'temp') drawTemp(null); else drawMix();
    }
    show();
    return { destroy: function () {} };
  }
  waterLab.model = model;

  KL.registerWidget('s4-water/water-lab', waterLab);
})(typeof window !== 'undefined' ? window : globalThis);
