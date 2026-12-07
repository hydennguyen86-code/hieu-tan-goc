/* [Opus] b7-plant-transport widgets (KHTN 7, Bài 28–30).
 * "b7-plant-transport/water-path": a plant in the ground, with a zoomed stoma on the leaf. The child sets the light
 * (night, shade, sun), the water in the soil (dry, a little, enough), the air (humid or dry) and the wind (calm or windy)
 * with big buttons, and sees: whether the stomata open (guard cells swell) or close, how fast water drops climb the xylem
 * from the soil to the leaf, how much water vapour leaves the leaf, whether CO2 can get in, and whether the leaf wilts.
 * A second control follows one drop of water stage by stage along model.path().
 * All amounts are RELATIVE units (0-1, shown as 0-10), not measured values. Qualitative rules from the textbook:
 *   - most plants open their stomata in light when they have enough water; dark or too little water -> they close;
 *   - transpiration goes mostly through open stomata; it is stronger in dry air (and with wind);
 *   - transpiration is the pull at the top of the upward stream, so in a steady state uptake = transpiration.
 * Pure model: KL.widgets['b7-plant-transport/water-path'].model (no DOM, unit-tested).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var LIGHT = [
    { id: 0, name: { vi: 'Đêm', en: 'Night' } },
    { id: 1, name: { vi: 'Trời râm', en: 'Cloudy' } },
    { id: 2, name: { vi: 'Nắng', en: 'Sunny' } }
  ];
  var SOIL = [
    { id: 0, name: { vi: 'Khô', en: 'Dry' } },
    { id: 1, name: { vi: 'Hơi ẩm', en: 'A little damp' } },
    { id: 2, name: { vi: 'Đủ nước', en: 'Well watered' } }
  ];
  var AIR = [
    { id: 'humid', name: { vi: 'Ẩm', en: 'Humid' } },
    { id: 'dry', name: { vi: 'Khô', en: 'Dry' } }
  ];
  var WIND = [
    { id: false, name: { vi: 'Lặng gió', en: 'Calm' } },
    { id: true, name: { vi: 'Có gió', en: 'Windy' } }
  ];
  /* the way water and dissolved minerals travel (Bài 30, Hình 30.1 and 30.2) */
  var PATH = [
    { id: 'soil', name: { vi: 'Đất: nước và chất khoáng hoà tan', en: 'Soil: water with dissolved minerals' } },
    { id: 'root-hair', name: { vi: 'Lông hút của rễ', en: 'Root hairs' } },
    { id: 'root-cortex', name: { vi: 'Tế bào vỏ rễ', en: 'Root cortex cells' } },
    { id: 'xylem-root', name: { vi: 'Mạch gỗ của rễ', en: 'Xylem in the root' } },
    { id: 'xylem-stem', name: { vi: 'Mạch gỗ của thân', en: 'Xylem in the stem' } },
    { id: 'leaf', name: { vi: 'Lá', en: 'Leaf' } },
    { id: 'stoma', name: { vi: 'Khí khổng: ra ngoài thành hơi nước', en: 'Stomata: out as water vapour' } }
  ];
  var VESSELS = {
    water:    { vessel: 'xylem', direction: 'up' },
    minerals: { vessel: 'xylem', direction: 'up' },
    organic:  { vessel: 'phloem', direction: 'down' }   // made in the leaf, carried to where it is used or stored
  };

  function r2(x) { return Math.round(x * 1000) / 1000; }
  function norm(s) {
    s = s || {};
    var light = [0, 1, 2].indexOf(s.light) >= 0 ? s.light : 1;
    var soil = [0, 1, 2].indexOf(s.soilWater) >= 0 ? s.soilWater : 2;
    return { light: light, soilWater: soil, air: s.air === 'dry' ? 'dry' : 'humid', wind: s.wind === true };
  }

  var model = {
    LIGHT: LIGHT, SOIL: SOIL, AIR: AIR, WIND: WIND,
    /** How wide the stomata are, 0-1: light opens them, too little water closes them. 0 in the dark or in dry soil. */
    aperture: function (state) {
      var s = norm(state), lf = [0, 0.5, 1][s.light], wf = [0, 0.5, 1][s.soilWater];
      return r2(lf * wf);
    },
    /** 'open' | 'closed' (textbook: most plants open them in light when they have enough water). */
    stomata: function (state) { return model.aperture(state) > 0 ? 'open' : 'closed'; },
    /** Water vapour leaving the leaves, relative 0-1: through open stomata, stronger in dry air and with wind. */
    transpiration: function (state) {
      var s = norm(state), demand = 1 + (s.air === 'dry' ? 1 : 0) + (s.wind ? 1 : 0);
      return r2(model.aperture(s) * demand / 3);
    },
    /** Water pulled up the xylem, relative 0-1: equal to what the leaves give off (transpiration is the pull at the top). */
    uptake: function (state) { return model.transpiration(state); },
    /** CO2 can diffuse into the leaf only through open stomata. */
    co2In: function (state) { return model.stomata(state) === 'open'; },
    /** The leaves wilt when the soil is dry. */
    wilted: function (state) { return norm(state).soilWater === 0; },
    /** Everything the widget shows for a state. */
    status: function (state) {
      var s = norm(state);
      return { state: s, stomata: model.stomata(s), aperture: model.aperture(s), transpiration: model.transpiration(s),
        uptake: model.uptake(s), co2In: model.co2In(s), wilted: model.wilted(s) };
    },
    /** The stages of the upward stream, in order: soil -> root hairs -> root cortex -> xylem (root, stem) -> leaf -> stomata. */
    path: function () { return PATH.map(function (p) { return { id: p.id, name: { vi: p.name.vi, en: p.name.en } }; }); },
    /** Which vessel carries a substance, and which way: water and minerals up the xylem, organic matter down the phloem. */
    vessel: function (substance) { var v = Object.prototype.hasOwnProperty.call(VESSELS, substance) ? VESSELS[substance] : null; return v ? { vessel: v.vessel, direction: v.direction } : null; },
    /** 0-10 for display (relative units). */
    tenths: function (x) { return Math.round(x * 10); }
  };

  /* ---------- drawing (DOM) ---------- */
  var GREEN = '#22c55e', GREEN_D = '#15803d', WILT = '#bcc24a', WILT_D = '#7c7a1f', WATER = '#2563eb', VAPOUR = '#7dd3fc';
  var W = 400, H = 330, GROUND = 240;
  /* the route of a drop: soil -> root hair -> along a side root -> main root -> up the stem -> into the right leaf */
  var ROUTE = [[70, 306], [112, 302], [160, 262], [160, 128], [200, 106], [236, 94]];
  /* where the "follow one drop" marker sits for each stage of model.path() */
  var STAGE_AT = [[70, 306], [112, 302], [134, 279], [160, 290], [160, 185], [222, 99], [326, 176]];
  var INSET = { x: 326, y: 176, r: 56 };

  function routeLen() {
    var L = 0, segs = [];
    for (var i = 1; i < ROUTE.length; i++) { var d = Math.hypot(ROUTE[i][0] - ROUTE[i - 1][0], ROUTE[i][1] - ROUTE[i - 1][1]); segs.push(d); L += d; }
    return { L: L, segs: segs };
  }
  var RL = routeLen();
  function along(u) {   // point at fraction u (0-1) of the route
    var d = u * RL.L;
    for (var i = 0; i < RL.segs.length; i++) {
      if (d <= RL.segs[i]) { var k = d / RL.segs[i]; return [ROUTE[i][0] + k * (ROUTE[i + 1][0] - ROUTE[i][0]), ROUTE[i][1] + k * (ROUTE[i + 1][1] - ROUTE[i][1])]; }
      d -= RL.segs[i];
    }
    return ROUTE[ROUTE.length - 1];
  }

  /* a leaf from base (x1,y1) to tip (x2,y2), half-width w */
  function leafD(x1, y1, x2, y2, w) {
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L * w * 2, ny = dx / L * w * 2;
    return 'M' + x1 + ',' + y1 + ' Q' + (mx + nx).toFixed(1) + ',' + (my + ny).toFixed(1) + ' ' + x2 + ',' + y2 + ' Q' + (mx - nx).toFixed(1) + ',' + (my - ny).toFixed(1) + ' ' + x1 + ',' + y1 + ' Z';
  }
  /* two guard cells: open = swollen (turgid) with a dark pore between them; closed = slack, pore shut. Thick inner wall. */
  function stomaNodes(el, cx, cy, s, ap) {
    var open = ap > 0, a = (open ? 30 : 25) * s, b = 46 * s, pb = 33 * s, w = 13 * s * Math.sqrt(ap), out = [];
    var cellL = 'M' + cx + ',' + (cy - b) + ' A' + a + ',' + b + ' 0 0 0 ' + cx + ',' + (cy + b) + ' L' + cx + ',' + (cy + pb) + ' Q' + (cx - 2 * w) + ',' + cy + ' ' + cx + ',' + (cy - pb) + ' Z';
    var cellR = 'M' + cx + ',' + (cy - b) + ' A' + a + ',' + b + ' 0 0 1 ' + cx + ',' + (cy + b) + ' L' + cx + ',' + (cy + pb) + ' Q' + (cx + 2 * w) + ',' + cy + ' ' + cx + ',' + (cy - pb) + ' Z';
    out.push(el('path', { d: cellL, fill: open ? '#86efac' : '#bbf7d0', stroke: GREEN_D, 'stroke-width': 2, class: 'guard-cell' }));
    out.push(el('path', { d: cellR, fill: open ? '#86efac' : '#bbf7d0', stroke: GREEN_D, 'stroke-width': 2, class: 'guard-cell' }));
    if (open) out.push(el('path', { d: 'M' + cx + ',' + (cy - pb) + ' Q' + (cx - 2 * w) + ',' + cy + ' ' + cx + ',' + (cy + pb) + ' Q' + (cx + 2 * w) + ',' + cy + ' ' + cx + ',' + (cy - pb) + ' Z',
      fill: '#1e293b', 'data-role': 'pore' }));
    out.push(el('path', { d: 'M' + cx + ',' + (cy - pb) + ' Q' + (cx - 2 * w) + ',' + cy + ' ' + cx + ',' + (cy + pb), fill: 'none', stroke: '#14532d', 'stroke-width': 5 * s + 1 }));
    out.push(el('path', { d: 'M' + cx + ',' + (cy - pb) + ' Q' + (cx + 2 * w) + ',' + cy + ' ' + cx + ',' + (cy + pb), fill: 'none', stroke: '#14532d', 'stroke-width': 5 * s + 1 }));
    [-0.45, 0, 0.45].forEach(function (k) {
      out.push(el('circle', { cx: cx - a * 0.55, cy: cy + k * b, r: 3.2 * s + 1, fill: GREEN_D }));
      out.push(el('circle', { cx: cx + a * 0.55, cy: cy + k * b, r: 3.2 * s + 1, fill: GREEN_D }));
    });
    return out;
  }
  function arrowNodes(el, x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 11, hw = 6, bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a), px = -Math.sin(a) * hw, py = Math.cos(a) * hw;
    return [el('line', { x1: x1, y1: y1, x2: bx, y2: by, stroke: color, 'stroke-width': w || 4, 'stroke-linecap': 'round' }),
      el('path', { d: 'M' + x2 + ',' + y2 + ' L' + (bx + px) + ',' + (by + py) + ' L' + (bx - px) + ',' + (by - py) + ' Z', fill: color })];
  }

  function waterPath(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var st = { light: 1, soilWater: 1, air: 'humid', wind: false, step: -1, moved: false };
    KL.ui.addStyle('b7-plant-transport', '.bpt-lab .kl-svg{max-width:460px;display:block;margin:0 auto}.bpt-lab .wk-seg button{min-height:46px;min-width:46px}' +
      '.bpt-lab>.wk-controls{margin-top:.7rem}.bpt-meter{display:inline-block;width:90px;height:12px;border-radius:6px;background:#e2e8f0;margin-left:.4rem;vertical-align:middle;overflow:hidden}' +
      '.bpt-meter>i{display:block;height:100%;background:#38bdf8}.bpt-path{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;margin-top:.7rem}' +
      '.bpt-path .wk-btn{min-height:46px}');
    var wrap = h('div.bpt-lab');
    host.appendChild(wrap);
    var svg = S.create(W, H, { alt: { vi: 'Cây mọc trên đất. Giọt nước đi từ đất vào rễ, lên thân tới lá. Vòng tròn phóng to một khí khổng trên lá.',
      en: 'A plant in the ground. Drops of water go from the soil into the root, up the stem to a leaf. A circle zooms in on one stoma of the leaf.' } });
    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var stepInfo = h('span.wk-value', { 'data-role': 'stage' });

    function seg(label, options, key, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': st[key] === o.id ? 'true' : 'false', 'data-value': String(o.id),
            onclick: function () { if (st[key] === o.id) return; st[key] = o.id; st.moved = true; update(); } }, bi(o.name)));
        });
      }
      draw();
      var g = h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
      g.redraw = draw;
      return g;
    }
    var segs = [
      seg({ vi: 'Ánh sáng', en: 'Light' }, LIGHT, 'light', 'light'),
      seg({ vi: 'Nước trong đất', en: 'Water in the soil' }, SOIL, 'soilWater', 'soil'),
      seg({ vi: 'Không khí', en: 'Air' }, AIR, 'air', 'air'),
      seg({ vi: 'Gió', en: 'Wind' }, WIND, 'wind', 'wind')
    ];
    var nextBtn = h('button.wk-btn', { type: 'button', 'data-role': 'next-stage', onclick: function () {
      st.step = st.step >= PATH.length - 1 ? 0 : st.step + 1;
      if (st.step === PATH.length - 1) ctx.done('path');
      update(true);
    } }, bi({ vi: 'Theo một giọt nước: đi tiếp', en: 'Follow one drop: next' }));

    wrap.appendChild(svg);
    wrap.appendChild(readout);
    wrap.appendChild(msg);
    wrap.appendChild(h('div.wk-controls', null, segs));
    wrap.appendChild(h('div.bpt-path', null, [nextBtn, stepInfo]));

    var drops = [], puffs = [];
    function drawScene(stt) {
      var s = stt.state, wil = stt.wilted, ap = stt.aperture, i;
      S.clear(svg);
      var sky = ['#334155', '#dbe4ee', '#e0f2fe'][s.light];
      svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, rx: 16, fill: sky }));
      /* sun, cloud or moon */
      if (s.light === 2) {
        svg.appendChild(el('circle', { cx: 46, cy: 46, r: 22, fill: '#facc15', 'data-role': 'sun' }));
        for (i = 0; i < 8; i++) { var a = i * Math.PI / 4; svg.appendChild(el('line', { x1: 46 + 28 * Math.cos(a), y1: 46 + 28 * Math.sin(a), x2: 46 + 38 * Math.cos(a), y2: 46 + 38 * Math.sin(a), stroke: '#f59e0b', 'stroke-width': 4, 'stroke-linecap': 'round' })); }
      } else if (s.light === 1) {
        svg.appendChild(el('circle', { cx: 52, cy: 42, r: 18, fill: '#fde68a' }));
        [[34, 56, 18], [56, 50, 22], [80, 58, 16]].forEach(function (c) { svg.appendChild(el('circle', { cx: c[0], cy: c[1], r: c[2], fill: '#f1f5f9', stroke: '#94a3b8', 'stroke-width': 1.5 })); });
        svg.appendChild(el('rect', { x: 20, y: 56, width: 74, height: 18, fill: '#f1f5f9' }));
      } else {
        svg.appendChild(el('path', { d: 'M52,22 A24,24 0 1 0 70,62 A19,19 0 1 1 52,22 Z', fill: '#fef9c3', 'data-role': 'moon' }));
        [[110, 30], [250, 24], [200, 54], [140, 70]].forEach(function (p) { svg.appendChild(el('circle', { cx: p[0], cy: p[1], r: 2, fill: '#fef9c3' })); });
      }
      /* humid air: soft mist; wind: streaks */
      if (s.air === 'humid') [[150, 26, 110], [250, 50, 120], [20, 120, 100], [210, 222, 110], [24, 214, 90]].forEach(function (p) {   // mist bands
        svg.appendChild(el('rect', { x: p[0], y: p[1], width: p[2], height: 9, rx: 4.5, fill: '#ffffff', opacity: s.light === 0 ? 0.3 : 0.75, 'data-role': 'mist' }));
      });
      if (s.wind) [[14, 132, 70], [24, 168, 60], [10, 204, 76]].forEach(function (p) {
        svg.appendChild(el('path', { d: 'M' + p[0] + ',' + p[1] + ' q' + p[2] / 2 + ',-10 ' + p[2] + ',0', fill: 'none', stroke: s.light === 0 ? '#cbd5e1' : '#64748b', 'stroke-width': 3, 'stroke-linecap': 'round', 'data-role': 'wind' }));
      });
      /* soil: colour by water */
      var soilFill = ['#d6a76c', '#a16207', '#713f12'][s.soilWater];
      svg.appendChild(el('path', { d: 'M0,' + GROUND + ' H' + W + ' V' + (H - 16) + ' Q' + W + ',' + H + ' ' + (W - 16) + ',' + H + ' H16 Q0,' + H + ' 0,' + (H - 16) + ' Z', fill: soilFill }));
      if (s.soilWater === 0) [[40, 262, 30], [230, 280, 26], [300, 300, 34], [90, 312, 22]].forEach(function (c) {
        svg.appendChild(el('path', { d: 'M' + c[0] + ',' + c[1] + ' l8,8 l-4,8 l10,6', fill: 'none', stroke: '#92400e', 'stroke-width': 2 }));
      });
      if (s.soilWater > 0) for (i = 0; i < (s.soilWater === 2 ? 16 : 7); i++) {
        svg.appendChild(el('circle', { cx: 20 + ((i * 67) % 360), cy: 256 + ((i * 29) % 62), r: 3, fill: '#93c5fd', opacity: 0.85 }));
      }
      /* roots with root hairs */
      var root = '#f5deb3', rootD = '#a16207';
      [['M160,' + GROUND + ' L160,318', 7], ['M160,262 L112,302', 5], ['M160,272 L206,310', 5], ['M112,302 L84,312', 3]].forEach(function (r) {
        svg.appendChild(el('path', { d: r[0], stroke: root, 'stroke-width': r[1], 'stroke-linecap': 'round', fill: 'none' }));
      });
      [[118, 297, -1], [124, 292, -1], [130, 287, -1], [98, 307, -1], [190, 297, 1], [198, 303, 1], [160, 300, 0], [160, 308, 0]].forEach(function (p) {
        svg.appendChild(el('line', { x1: p[0], y1: p[1], x2: p[0] + (p[2] === 0 ? 8 : -6 * p[2]), y2: p[1] + (p[2] === 0 ? 2 : 8), stroke: rootD, 'stroke-width': 1.5 }));
        svg.appendChild(el('line', { x1: p[0], y1: p[1], x2: p[0] + (p[2] === 0 ? -8 : 6 * p[2]), y2: p[1] + (p[2] === 0 ? 2 : -8), stroke: rootD, 'stroke-width': 1.5 }));
      });
      /* stem with the xylem drawn inside, leaves (droop when wilted) */
      var lf = wil ? WILT : GREEN, lfD = wil ? WILT_D : GREEN_D;
      svg.appendChild(el('rect', { x: 151, y: 92, width: 18, height: GROUND - 92, rx: 6, fill: wil ? '#9aa33a' : '#16a34a' }));
      svg.appendChild(el('line', { x1: 160, y1: 100, x2: 160, y2: 316, stroke: '#bfdbfe', 'stroke-width': 4, 'data-role': 'xylem' }));
      var L1 = wil ? [152, 150, 84, 214] : [152, 150, 58, 116], L2 = wil ? [168, 118, 236, 186] : [168, 118, 262, 86], L3 = wil ? [160, 96, 128, 126] : [160, 96, 136, 66], L4 = wil ? [160, 96, 192, 126] : [160, 96, 184, 66];
      [[L1, 22], [L2, 22], [L3, 10], [L4, 10]].forEach(function (p) {
        var c = p[0];
        svg.appendChild(el('path', { d: leafD(c[0], c[1], c[2], c[3], p[1]), fill: lf, stroke: lfD, 'stroke-width': 2, class: 'leaf' + (wil ? ' wilted' : '') }));
        svg.appendChild(el('line', { x1: c[0], y1: c[1], x2: c[2], y2: c[3], stroke: lfD, 'stroke-width': 1.5 }));
      });
      /* the zoom circle on a stoma of the right leaf */
      var lx = wil ? 214 : 226, ly = wil ? 164 : 96;
      svg.appendChild(el('line', { x1: lx, y1: ly, x2: INSET.x - INSET.r * 0.7, y2: INSET.y - INSET.r * 0.7, stroke: '#475569', 'stroke-width': 2, 'stroke-dasharray': '5 4' }));
      svg.appendChild(el('circle', { cx: lx, cy: ly, r: 6, fill: 'none', stroke: '#475569', 'stroke-width': 2 }));
      svg.appendChild(el('circle', { cx: INSET.x, cy: INSET.y, r: INSET.r, fill: '#f0fdf4', stroke: '#475569', 'stroke-width': 2.5 }));
      stomaNodes(el, INSET.x, INSET.y, 0.95, ap).forEach(function (n) { svg.appendChild(n); });
      svg.appendChild(el('g', { 'data-role': 'stomata', 'data-state': stt.stomata, 'data-aperture': ap }));
      /* gases through an open stoma (in light: photosynthesis takes CO2 in, gives O2 out) */
      if (stt.stomata === 'open') {
        arrowNodes(el, 250, 214, 312, 186, '#475569', 4).forEach(function (n) { svg.appendChild(n); });
        svg.appendChild(el('text', { x: 236, y: 232, 'font-size': 18, 'font-weight': 800, fill: '#334155', text: 'CO₂' }));
        arrowNodes(el, 336, 160, 372, 118, '#0d9488', 4).forEach(function (n) { svg.appendChild(n); });
        svg.appendChild(el('text', { x: 350, y: 108, 'font-size': 18, 'font-weight': 800, fill: '#0d9488', text: 'O₂' }));
      }
      /* the stream: drops climbing the xylem, vapour puffs leaving the pore */
      drops = []; puffs = [];
      var nd = stt.uptake > 0 ? Math.max(1, Math.round(stt.uptake * 8)) : 0, g = el('g', { 'data-role': 'drops', 'data-count': nd });
      for (i = 0; i < nd; i++) { var d = el('circle', { r: 5, fill: WATER, stroke: '#fff', 'stroke-width': 1.5 }); d._ph = i / nd; g.appendChild(d); drops.push(d); }
      svg.appendChild(g);
      var np = stt.transpiration > 0 ? Math.max(1, Math.round(stt.transpiration * 5)) : 0, gp = el('g', { 'data-role': 'vapour', 'data-count': np });
      for (i = 0; i < np; i++) { var p = el('circle', { r: 6, fill: VAPOUR, stroke: '#0284c7', 'stroke-width': 1.5, opacity: 0.9 }); p._ph = i / np; gp.appendChild(p); puffs.push(p); }
      svg.appendChild(gp);
      if (np) svg.appendChild(el('text', { x: 282, y: 136, 'font-size': 18, 'font-weight': 800, fill: '#0369a1', 'text-anchor': 'end', text: 'H₂O' }));
      /* "follow one drop" marker */
      if (st.step >= 0) {
        var at = STAGE_AT[st.step];
        svg.appendChild(el('circle', { cx: at[0], cy: at[1], r: 13, fill: 'none', stroke: '#dc2626', 'stroke-width': 3.5, 'data-role': 'stage-ring', 'data-stage': PATH[st.step].id }));
        svg.appendChild(el('circle', { cx: at[0], cy: at[1], r: 7, fill: '#1d4ed8' }));
      }
      place(0);
    }
    var clock = 0;
    function place(t) {
      var stt = model.status(st), speed = 0.06 + 0.2 * stt.uptake;
      drops.forEach(function (d) { var p = along((d._ph + t * speed) % 1); d.setAttribute('cx', p[0].toFixed(1)); d.setAttribute('cy', p[1].toFixed(1)); });
      puffs.forEach(function (p) {
        var u = (p._ph + t * (0.15 + 0.3 * stt.transpiration)) % 1;
        p.setAttribute('cx', (INSET.x - 4 - u * 30).toFixed(1)); p.setAttribute('cy', (INSET.y - u * 50).toFixed(1));
        p.setAttribute('opacity', (0.95 - 0.7 * u).toFixed(2));
      });
    }
    var stopAnim = S.reducedMotion() ? null : S.animate(host, function (dt) { clock += dt; place(clock); });

    function update(fromStep) {
      var stt = model.status(st), s = stt.state;
      segs.forEach(function (g) { g.redraw(); });
      drawScene(stt);
      KL.ui.clear(readout);
      var stName = stt.stomata === 'closed' ? { vi: 'đóng', en: 'closed' } : stt.aperture >= 1 ? { vi: 'mở rộng', en: 'wide open' } : { vi: 'mở hé', en: 'partly open' };
      readout.appendChild(bi({ vi: 'Khí khổng: ' + stName.vi, en: 'Stomata: ' + stName.en }, 'span', 'wk-value'));
      var tv = h('span.wk-value', { 'data-role': 'transpiration', 'data-value': stt.transpiration },
        [bi({ vi: 'Thoát hơi nước: ' + model.tenths(stt.transpiration) + '/10', en: 'Transpiration: ' + model.tenths(stt.transpiration) + '/10' }),
          h('span.bpt-meter', null, h('i', { style: 'width:' + Math.round(stt.transpiration * 100) + '%' }))]);
      readout.appendChild(tv);
      readout.appendChild(bi({ vi: 'CO₂ vào lá: ' + (stt.co2In ? 'có' : 'không'), en: 'CO₂ into the leaf: ' + (stt.co2In ? 'yes' : 'no') }, 'span', 'wk-value'));
      readout.appendChild(bi({ vi: 'Lá: ' + (stt.wilted ? 'héo' : 'tươi'), en: 'Leaves: ' + (stt.wilted ? 'wilted' : 'fresh') }, 'span', 'wk-value'));
      KL.ui.clear(stepInfo);
      stepInfo.appendChild(bi(st.step < 0 ? { vi: 'Bấm để theo một giọt nước từ đất ra khỏi lá.', en: 'Tap to follow one drop from the soil out of the leaf.' }
        : { vi: 'Chặng ' + (st.step + 1) + '/' + PATH.length + ': ' + PATH[st.step].name.vi, en: 'Stage ' + (st.step + 1) + '/' + PATH.length + ': ' + PATH[st.step].name.en }));
      /* auto tasks: only after the child has changed something */
      if (st.moved && !fromStep) {
        if (s.light === 2 && s.soilWater === 2) ctx.done('sun-open');
        if (s.light === 0) ctx.done('dark-close');
        if (s.soilWater === 0) ctx.done('dry-wilt');
        if (stt.transpiration >= 1) ctx.done('most');
      }
      var m;
      if (s.soilWater === 0) m = { vi: 'Đất khô quá. Rễ không hút đủ nước, tế bào khí khổng xẹp xuống nên khí khổng đóng và lá héo. CO₂ cũng không vào được lá.',
        en: 'The soil is too dry. The roots cannot take up enough water, the guard cells go limp, so the stomata close and the leaves wilt. CO₂ cannot get into the leaf either.' };
      else if (s.light === 0) m = { vi: 'Trời tối. Ở đa số cây, khí khổng thường đóng lại, hơi nước gần như không thoát ra nên dòng nước trong mạch gỗ gần như dừng.',
        en: 'It is dark. In most plants the stomata usually close, almost no water vapour leaves, so the stream of water in the xylem almost stops.' };
      else if (stt.transpiration >= 1) m = { vi: 'Khi trời nắng, đất đủ nước, không khí khô và có gió, lá thoát hơi nước mạnh nhất nên kéo nước lên nhanh nhất. Ngày như thế con cần tưới cây nhiều hơn.',
        en: 'Sun, wet soil, dry air and wind: the leaves give off the most water vapour and water is pulled up fastest. On days like this a plant needs a lot of watering.' };
      else {
        m = { vi: 'Khí khổng ' + stName.vi + '. Hơi nước thoát ra khỏi lá và kéo dòng nước từ rễ đi lên theo mạch gỗ.',
          en: 'The stomata are ' + stName.en + '. Water vapour leaves the leaf and pulls the stream of water up from the root through the xylem.' };
        if (s.air === 'humid') { m.vi += ' Không khí ẩm nên hơi nước thoát ra chậm hơn.'; m.en += ' The air is humid, so vapour leaves more slowly.'; }
        if (s.soilWater === 1) { m.vi += ' Đất chỉ hơi ẩm nên khí khổng khép bớt lại.'; m.en += ' The soil is only a little damp, so the stomata partly close.'; }
      }
      KL.ui.clear(msg).appendChild(bi(m));
    }
    update();
    return { destroy: function () { if (stopAnim) stopAnim(); } };
  }
  waterPath.model = model;

  KL.registerWidget('b7-plant-transport/water-path', waterPath);
})(typeof window !== 'undefined' ? window : globalThis);
