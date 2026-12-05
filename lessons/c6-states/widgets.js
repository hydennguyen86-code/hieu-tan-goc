/* [Opus] c6-states widgets (KHTN 6 Bài 10): "c6-states/heat-lab", the "lò nhiệt" (heat lab).
 *
 * A closed flask of water, 12 particles in the particle model. Buttons only (no dragging):
 *   "Đun nóng" adds one portion of heat, "Làm lạnh" takes one away, "Làm lại" goes back to ice at −20 °C.
 * One portion of heat raises the temperature by 10 °C while there is only one state. At 0 °C it melts 3 of the
 * 12 particles instead (the temperature stays at 0 °C); at 100 °C it boils 2 of the 12 instead (stays at 100 °C).
 * So the temperature–time graph of the presses has a flat part at 0 °C and at 100 °C.
 * Between 0 °C and 100 °C one particle sits above the water: evaporation happens without boiling.
 *
 * Pure model (no DOM, unit-tested): KL.widgets['c6-states/heat-lab'].model
 *   stateAt(tempC) -> 'solid' | 'solid-liquid' | 'liquid' | 'liquid-gas' | 'gas'   (pure water, normal air pressure)
 *   transition(from, to) -> 'melting' | 'freezing' | 'vaporisation' | 'condensation' | null   (from/to: 'solid'|'liquid'|'gas')
 *   heatingCurve(steps) -> [{ minute, temp, state, solid, liquid, gas }], from ice at −20 °C, one portion of heat per minute
 *   at(q) -> the same record for q portions of heat (q = 0..MAXQ); change(q1, q2) -> what happened between two records
 *   arrange(solid, liquid, gas) -> particle positions in units of the particle radius (box 14 × 14)
 *   draw.box(x, y, r, counts, opts), graphSvg(points, opts), flaskSvg(rec) -> SVG strings (lesson.js reuses them)
 * Simplifications (said in the lesson's "model" callout): the number of presses on the flat parts is NOT to scale
 * (really, boiling all the water away takes several times longer than melting the ice); 12 particles stand for a huge number.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var N = 12, TMIN = -20, TMAX = 120, MELT = 0, BOIL = 100;
  var MAXQ = 22;   // portions of heat from ice at −20 °C to vapour at 120 °C
  var STATE_NAME = {
    'solid': { vi: 'rắn', en: 'solid' },
    'solid-liquid': { vi: 'rắn và lỏng', en: 'solid and liquid' },
    'liquid': { vi: 'lỏng', en: 'liquid' },
    'liquid-gas': { vi: 'lỏng và khí', en: 'liquid and gas' },
    'gas': { vi: 'khí (hơi nước)', en: 'gas (water vapour)' }
  };
  var CHANGE_NAME = {
    melting: { vi: 'sự nóng chảy', en: 'melting' },
    freezing: { vi: 'sự đông đặc', en: 'freezing' },
    vaporisation: { vi: 'sự hoá hơi', en: 'vaporisation' },
    condensation: { vi: 'sự ngưng tụ', en: 'condensation' }
  };

  /* ---------------------------------------------------------------- particle positions (units of r, box 14 × 14) */
  var SOLID = [];   // 4 × 3, touching, ordered, resting on the bottom
  [9, 11, 13].forEach(function (y) { [4, 6, 8, 10].forEach(function (x) { SOLID.push([x, y]); }); });
  var LIQUID = [   // close together but not in rows; bottom row first, so the last ones are at the surface
    [1.25, 12.85], [3.5, 12.55], [5.75, 12.95], [8.05, 12.5], [10.4, 12.95], [12.75, 12.7],
    [2.3, 10.6], [4.85, 10.3], [6.95, 10.75], [9.6, 10.4], [11.9, 10.55],
    [5.8, 8.2]
  ];
  var GAS = [   // far apart, filling the whole box; highest first
    [6.3, 1.8], [12.4, 1.9], [2.2, 2.4], [9.6, 3.0], [5.2, 5.6], [12.0, 6.0],
    [1.9, 6.8], [8.6, 7.3], [12.6, 9.9], [7.0, 10.2], [3.4, 11.6], [10.3, 12.2]
  ];
  var GAS_DIR = [200, 225, 300, 240, 250, 160, 300, 160, 135, 100, 60, 0];   // motion arrow directions (degrees) per gas slot
  /* melting: what is left of the ice keeps its order (3 columns on the left), the melted particles are loose beside it */
  var MIX = {
    3: [[8.6, 12.9], [11.0, 12.8], [9.9, 10.8]],
    6: [[8.4, 12.9], [10.7, 12.85], [12.9, 12.6], [9.5, 10.8], [11.9, 10.5], [3.0, 8.95]],
    9: [[8.4, 12.9], [10.7, 12.85], [12.9, 12.6], [2.6, 10.9], [5.0, 10.85], [7.3, 10.9], [9.6, 10.75], [11.95, 10.5], [6.2, 8.8]]
  };

  /** Positions of the 12 particles for a mix of states: [{ x, y, kind, slot }] in units of r. */
  function arrange(solid, liquid, gas) {
    if (solid + liquid + gas !== N) throw new Error('need ' + N + ' particles');
    var out = [], i;
    if (solid && gas) throw new Error('ice and vapour together are not drawn in this model');
    if (solid === N) return SOLID.map(function (p, k) { return { x: p[0], y: p[1], kind: 'solid', slot: k }; });
    if (solid) {
      if (!MIX[liquid]) throw new Error('melting is drawn for 3, 6 or 9 liquid particles');
      for (i = 0; i < solid; i++) out.push({ x: 2 + 2 * (i % 3), y: 13 - 2 * Math.floor(i / 3), kind: 'solid', slot: i });
      MIX[liquid].forEach(function (p, k) { out.push({ x: p[0], y: p[1], kind: 'liquid', slot: k }); });
      return out;
    }
    for (i = 0; i < liquid; i++) out.push({ x: LIQUID[i][0], y: LIQUID[i][1], kind: 'liquid', slot: i });
    for (i = 0; i < gas; i++) out.push({ x: GAS[i][0], y: GAS[i][1], kind: 'gas', slot: i });
    return out;
  }

  /* ---------------------------------------------------------------- the heat portions */
  /** Record after q portions of heat from ice at −20 °C. */
  function at(q) {
    if (typeof q !== 'number' || q !== Math.floor(q) || q < 0 || q > MAXQ) throw new Error('q must be a whole number 0..' + MAXQ);
    var temp, solid = 0, liquid = 0, gas = 0;
    if (q <= 1) { temp = TMIN + 10 * q; solid = N; }
    else if (q <= 5) { temp = MELT; liquid = 3 * (q - 1); solid = N - liquid; }        // q = 2..5: 3, 6, 9, 12 melted
    else if (q <= 14) { temp = 10 * (q - 5); gas = 1; liquid = N - 1; }               // 10..90 °C: one particle has evaporated
    else if (q <= 20) { temp = BOIL; gas = 2 * (q - 14); liquid = N - gas; }          // q = 15..20: 2, 4, ... 12 boiled
    else { temp = BOIL + 10 * (q - 20); gas = N; }
    var state = solid === N ? 'solid' : gas === N ? 'gas' : solid ? 'solid-liquid' : temp === BOIL ? 'liquid-gas' : 'liquid';
    return { q: q, minute: q, temp: temp, state: state, solid: solid, liquid: liquid, gas: gas };
  }

  var model = {
    N: N, TMIN: TMIN, TMAX: TMAX, MELT: MELT, BOIL: BOIL, MAXQ: MAXQ, STATE_NAME: STATE_NAME, CHANGE_NAME: CHANGE_NAME,
    /** State of pure water at normal air pressure. At exactly 0 °C (melting/freezing) and 100 °C (boiling) two states can be together. */
    stateAt: function (t) {
      if (typeof t !== 'number' || !isFinite(t)) throw new Error('temperature must be a number');
      return t < MELT ? 'solid' : t === MELT ? 'solid-liquid' : t < BOIL ? 'liquid' : t === BOIL ? 'liquid-gas' : 'gas';
    },
    /** Name of the change of state between two of the three states (solid ↔ gas directly is not part of this lesson: null). */
    transition: function (from, to) {
      var k = from + '>' + to;
      return { 'solid>liquid': 'melting', 'liquid>solid': 'freezing', 'liquid>gas': 'vaporisation', 'gas>liquid': 'condensation' }[k] || null;
    },
    at: at,
    /** Temperature every minute while heating ice from −20 °C, one portion of heat per minute: steps + 1 records (at most MAXQ + 1). */
    heatingCurve: function (steps) {
      var n = Math.max(0, Math.min(MAXQ, Math.floor(steps))), out = [];
      for (var q = 0; q <= n; q++) out.push(at(q));
      return out;
    },
    /** What changed from record a to record b (neighbouring q). kind: the change of state, 'boiling' when vaporising at 100 °C. */
    change: function (a, b) {
      if (b.gas > a.gas) return b.temp === BOIL && a.temp >= 90 && b.gas > 1 ? 'boiling' : 'evaporation';
      if (b.gas < a.gas) return 'condensation';
      if (b.liquid > a.liquid && b.solid < a.solid) return 'melting';
      if (b.solid > a.solid) return 'freezing';
      return null;
    },
    heat: function (q) { return Math.min(MAXQ, q + 1); },
    cool: function (q) { return Math.max(0, q - 1); },
    arrange: arrange
  };

  /* ---------------------------------------------------------------- drawing (strings, no DOM) */
  var INK = '#1e293b', GLASS = '#475569', P_FILL = '#38bdf8', P_LINE = '#0369a1', MUTED = '#64748b';
  function n1(v) { return +v.toFixed(1); }
  function T(x, y, vi, en, o) { return KL.svg.t(x, y, vi, en, o); }
  function head(x1, y1, x2, y2, color, w) {   // a short arrow with an open head
    var a = Math.atan2(y2 - y1, x2 - x1), L = 5 + w;
    return '<path d="M' + n1(x1) + ',' + n1(y1) + ' L' + n1(x2) + ',' + n1(y2) + ' M' + n1(x2 - L * Math.cos(a - 0.55)) + ',' + n1(y2 - L * Math.sin(a - 0.55)) +
      ' L' + n1(x2) + ',' + n1(y2) + ' L' + n1(x2 - L * Math.cos(a + 0.55)) + ',' + n1(y2 - L * Math.sin(a + 0.55)) + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /** One particle: class="particle p-<kind>" (tests count them). */
  function dot(x, y, r, kind) {
    return '<circle class="particle p-' + kind + '" cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + r + '" fill="' + P_FILL + '" stroke="' + P_LINE + '" stroke-width="' + Math.max(1.5, n1(r / 6)) + '"/>';
  }
  /** A 14r × 14r box of particles with its top-left corner at (x, y).
   *  counts = { solid, liquid, gas }; opts.motion: draw how the particles move; opts.fill: box colour; opts.lid: false for an open box. */
  function box(x, y, r, counts, opts) {
    opts = opts || {};
    var W = 14 * r, list = arrange(counts.solid || 0, counts.liquid || 0, counts.gas || 0), s = '', marks = '';
    s += '<rect class="pbox" x="' + x + '" y="' + y + '" width="' + W + '" height="' + W + '" rx="' + n1(r * 0.6) + '" fill="' + (opts.fill || '#ffffff') + '" stroke="' + GLASS + '" stroke-width="' + Math.max(2.5, n1(r / 3.5)) + '"/>';
    if (opts.motion) list.forEach(function (p) {
      var cx = x + p.x * r, cy = y + p.y * r, w = Math.max(2, n1(r / 4));
      if (p.kind === 'gas') {
        var a = GAS_DIR[p.slot] * Math.PI / 180;
        marks += head(cx + 1.15 * r * Math.cos(a), cy - 1.15 * r * Math.sin(a), cx + 2.3 * r * Math.cos(a), cy - 2.3 * r * Math.sin(a), '#7c3aed', w);
      } else if (p.kind === 'liquid' && p.y < 11.5 && p.slot % 2 === 0) {   // a few at the surface slide sideways
        var d = p.slot % 4 === 0 ? 1 : -1;
        marks += head(cx - d * 0.2 * r, cy - 1.45 * r, cx + d * 1.1 * r, cy - 1.45 * r, '#0d9488', w);
      } else if (p.kind === 'solid' && p.y === 9 && counts.solid === N) {   // the top row shakes in place
        marks += '<path d="M' + n1(cx - 0.55 * r) + ',' + n1(cy - 1.35 * r) + ' q' + n1(0.55 * r) + ',' + n1(-0.45 * r) + ' ' + n1(1.1 * r) + ',0" fill="none" stroke="#b45309" stroke-width="' + w + '" stroke-linecap="round"/>';
      }
    });
    list.forEach(function (p) { s += dot(x + p.x * r, y + p.y * r, r, p.kind); });
    return '<g class="pbox-group" data-solid="' + (counts.solid || 0) + '" data-liquid="' + (counts.liquid || 0) + '" data-gas="' + (counts.gas || 0) + '">' + s + marks + '</g>';
  }

  /** Temperature–time graph, viewBox 0 0 400 240. points = records from at(); opts.labels: name the flat parts; opts.now: mark the last point. */
  var G = { x0: 70, x1: 385, y: function (t) { return n1(190 - (t - TMIN) * 150 / (TMAX - TMIN)); } };
  function graphSvg(points, opts) {
    opts = opts || {};
    var s = '<rect width="400" height="240" rx="16" fill="#f8fafc"/>', dx = (G.x1 - G.x0) / MAXQ;
    var first = points.length > MAXQ + 1 ? points.length - MAXQ - 1 : 0, pts = points.slice(first);
    /* axes and the two marked temperatures */
    s += '<line x1="' + G.x0 + '" y1="' + G.y(TMIN) + '" x2="' + G.x1 + '" y2="' + G.y(TMIN) + '" stroke="' + GLASS + '" stroke-width="2.5"/>';
    s += '<line x1="' + G.x0 + '" y1="' + G.y(TMAX) + '" x2="' + G.x0 + '" y2="' + G.y(TMIN) + '" stroke="' + GLASS + '" stroke-width="2.5"/>';
    [[BOIL, '#b91c1c'], [MELT, '#1d4ed8']].forEach(function (m) {
      s += '<line class="mark-' + m[0] + '" x1="' + G.x0 + '" y1="' + G.y(m[0]) + '" x2="' + G.x1 + '" y2="' + G.y(m[0]) + '" stroke="' + m[1] + '" stroke-width="1.5" stroke-dasharray="5 5"/>';
      s += '<text x="' + (G.x0 - 6) + '" y="' + n1(G.y(m[0]) + 6) + '" text-anchor="end" font-size="17" font-weight="800" fill="' + m[1] + '">' + m[0] + ' °C</text>';
    });
    s += '<text x="' + (G.x0 - 6) + '" y="' + n1(G.y(TMAX) + 6) + '" text-anchor="end" font-size="16" fill="' + MUTED + '">' + TMAX + '</text>';
    s += '<text x="' + (G.x0 - 6) + '" y="' + n1(G.y(TMIN) + 6) + '" text-anchor="end" font-size="16" fill="' + MUTED + '">−' + (-TMIN) + '</text>';
    s += T(n1((G.x0 + G.x1) / 2), 214, 'thời gian (số lần đun)', 'time (heat presses)', { size: 16, fill: MUTED });
    if (opts.labels) {
      var mx = G.x0 + 3.5 * dx, bx = G.x0 + 17.5 * dx;
      s += T(n1(mx), n1(G.y(MELT) - 26), 'nóng chảy', 'melting', { size: 16, weight: 800, fill: '#1d4ed8' });
      s += T(n1(bx), n1(G.y(BOIL) + 24), 'sôi', 'boiling', { size: 16, weight: 800, fill: '#b91c1c' });
    }
    /* the line, coloured by state */
    var COL = { 'solid': '#2563eb', 'solid-liquid': '#2563eb', 'liquid': '#0d9488', 'liquid-gas': '#b91c1c', 'gas': '#7c3aed' };
    for (var i = 1; i < pts.length; i++) {
      var a = pts[i - 1], b = pts[i];
      s += '<line class="seg" x1="' + n1(G.x0 + (i - 1) * dx) + '" y1="' + G.y(a.temp) + '" x2="' + n1(G.x0 + i * dx) + '" y2="' + G.y(b.temp) + '" stroke="' + COL[b.state] + '" stroke-width="5" stroke-linecap="round"/>';
    }
    if (pts.length) {
      var last = pts[pts.length - 1];
      s += '<circle class="now" cx="' + n1(G.x0 + (pts.length - 1) * dx) + '" cy="' + G.y(last.temp) + '" r="' + (opts.now === false ? 4 : 7) + '" fill="' + COL[last.state] + '" stroke="#ffffff" stroke-width="2"/>';
    }
    return '<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  }

  /* closed flask seen with the eye (no particles): ice, water, bubbles, invisible vapour as dashed rings */
  function vap(x, y) { return '<circle class="vap" cx="' + n1(x) + '" cy="' + n1(y) + '" r="6" fill="none" stroke="' + MUTED + '" stroke-width="2.5" stroke-dasharray="4 3"/>'; }
  function flask(x, b, w, h, rec) {   // straight glass jar with a lid; bottom at b
    var s = '', inner = w - 8, full = h - 22;
    var waterH = n1(full * 0.62 * rec.liquid / N), iceH = n1(full * 0.62 * 1.09 * rec.solid / N);
    if (rec.solid === N) {
      s += '<rect class="ice-block" x="' + (x + 4) + '" y="' + n1(b - 3 - iceH) + '" width="' + inner + '" height="' + iceH + '" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2.5"/>' +
        '<path d="M' + (x + 22) + ',' + n1(b - iceH + 8) + ' l12,16 l-4,14 M' + (x + w - 24) + ',' + n1(b - iceH + 14) + ' l-10,14" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>';
    } else {
      if (rec.liquid) s += '<rect class="water" x="' + (x + 4) + '" y="' + n1(b - 3 - waterH) + '" width="' + inner + '" height="' + waterH + '" fill="#7dd3fc" fill-opacity="0.75"/>' +
        '<line x1="' + (x + 4) + '" y1="' + n1(b - 3 - waterH) + '" x2="' + (x + w - 4) + '" y2="' + n1(b - 3 - waterH) + '" stroke="#0369a1" stroke-width="3"/>';
      for (var k = 0; k < Math.round(rec.solid / 3); k++) {   // floating ice chunks, one per 3 solid particles
        s += '<rect class="ice" x="' + (x + 10 + k * 26) + '" y="' + n1(b - 3 - waterH - 6) + '" width="22" height="20" rx="4" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2.5"/>';
      }
      if (rec.state === 'liquid-gas') {   // boiling: bubbles of vapour form inside the water
        [[0.25, 0.3, 6], [0.62, 0.55, 5], [0.42, 0.75, 4], [0.78, 0.25, 4], [0.18, 0.7, 4]].forEach(function (p) {
          var cy = b - 3 - waterH * p[1];
          if (waterH * p[1] > p[2] + 3 && waterH * (1 - p[1]) > p[2] + 2) s += '<circle class="bubble" cx="' + n1(x + 4 + inner * p[0]) + '" cy="' + n1(cy) + '" r="' + p[2] + '" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>';
        });
      }
      var top = b - 3 - waterH, room = top - (b - h + 14);
      var ring = [[0.12, 0.05], [0.5, 0.12], [0.88, 0.04], [0.28, 0.36], [0.7, 0.32], [0.06, 0.62], [0.48, 0.6], [0.92, 0.56], [0.22, 0.92], [0.62, 0.88], [0.94, 0.95], [0.36, 0.7]];
      for (var g = 0; g < rec.gas && room > 14; g++) s += vap(x + 10 + (inner - 12) * ring[g][0], b - h + 14 + 8 + (room - 16) * ring[g][1]);
    }
    s += '<path class="vessel" d="M' + x + ',' + (b - h + 8) + ' L' + x + ',' + b + ' L' + (x + w) + ',' + b + ' L' + (x + w) + ',' + (b - h + 8) + '" fill="none" stroke="' + GLASS + '" stroke-width="4" stroke-linejoin="round"/>';
    s += '<rect class="lid" x="' + (x - 6) + '" y="' + (b - h) + '" width="' + (w + 12) + '" height="9" rx="3" fill="' + GLASS + '"/>';
    return s;
  }

  /* lab scene, viewBox 0 0 400 250: thermometer, particle box, flask */
  function thermoY(t) { return n1(210 - (t - TMIN) * 146 / (TMAX - TMIN)); }
  function thermometer(x, t) {
    var ty = thermoY(t), s = '';
    s += '<rect x="' + (x - 10) + '" y="58" width="20" height="164" rx="10" fill="#ffffff" stroke="' + GLASS + '" stroke-width="3"/>';
    s += '<rect class="mercury" x="' + (x - 5) + '" y="' + ty + '" width="10" height="' + n1(226 - ty) + '" fill="#ef4444"/>';
    s += '<circle cx="' + x + '" cy="230" r="14" fill="#ef4444" stroke="' + GLASS + '" stroke-width="3"/>';
    for (var d = TMIN; d <= TMAX; d += 10) {
      var big = d === MELT || d === BOIL;
      s += '<line x1="' + (x + 10) + '" y1="' + thermoY(d) + '" x2="' + (x + (big ? 24 : 17)) + '" y2="' + thermoY(d) + '" stroke="' + GLASS + '" stroke-width="' + (big ? 3 : 2) + '"/>';
    }
    s += '<text x="' + (x + 27) + '" y="' + n1(thermoY(BOIL) + 6) + '" font-size="16" font-weight="800" fill="#b91c1c">100 °C</text>';
    s += '<text x="' + (x + 27) + '" y="' + n1(thermoY(MELT) + 6) + '" font-size="16" font-weight="800" fill="#1d4ed8">0 °C</text>';
    return s;
  }
  function deg(t) { return (t < 0 ? '−' + (-t) : String(t)) + ' °C'; }
  function sceneSvg(rec) {
    var bg = rec.temp < 0 ? '#eff6ff' : rec.temp > 20 ? '#fff7ed' : '#f8fafc', name = STATE_NAME[rec.state];
    var s = '<rect width="400" height="250" rx="16" fill="' + bg + '"/>';
    s += T(200, 27, 'Thể ' + name.vi + ' · ' + deg(rec.temp), name.en.charAt(0).toUpperCase() + name.en.slice(1) + ' · ' + deg(rec.temp), { size: 20, weight: 800, fill: INK });
    s += thermometer(40, rec.temp);
    s += box(124, 66, 10, rec, { motion: true, fill: '#ffffff' });
    s += flask(290, 206, 92, 140, rec);
    s += T(194, 228, 'mô hình hạt', 'particle model', { size: 16, fill: MUTED });
    s += T(336, 228, 'bình kín', 'closed jar', { size: 16, fill: MUTED });
    return '<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  }

  model.draw = { box: box, dot: dot, head: head, vap: vap, flask: flask, thermometer: thermometer, thermoY: thermoY };
  model.graphSvg = graphSvg;
  model.sceneSvg = sceneSvg;

  /* ---------------------------------------------------------------- widget */
  function heatLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var st = { q: 0, history: [at(0)] };
    KL.ui.addStyle('c6-states', '.c6s-lab .wk-btn{min-height:48px;font-size:1rem;padding:.35rem .9rem}.c6s-lab .wk-btn:disabled{opacity:.35;cursor:not-allowed}' +
      '.c6s-row{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:.6rem}.c6s-figs{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:.6rem}' +
      '.c6s-fig{max-width:520px;width:100%;margin:0 auto}');
    var wrap = h('div.c6s-lab');
    host.appendChild(wrap);
    var sceneBox = h('div.c6s-fig', { 'data-role': 'scene' }), graphBox = h('div.c6s-fig', { 'data-role': 'graph' });
    var out = h('div.wk-readout', { 'data-role': 'readout' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var coolBtn = h('button.wk-btn', { type: 'button', 'data-role': 'cool', onclick: function () { go(model.cool(st.q)); } }, bi({ vi: 'Làm lạnh', en: 'Cool' }));
    var heatBtn = h('button.wk-btn', { type: 'button', 'data-role': 'heat', onclick: function () { go(model.heat(st.q)); } }, bi({ vi: 'Đun nóng', en: 'Heat' }));
    var resetBtn = h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () { st.q = 0; st.history = [at(0)]; draw(null, null); } },
      bi({ vi: 'Làm lại từ nước đá', en: 'Start again with ice' }));
    wrap.appendChild(h('div.c6s-figs', null, [sceneBox, graphBox]));
    wrap.appendChild(h('div.c6s-row', null, [coolBtn, heatBtn, resetBtn]));
    wrap.appendChild(out);
    wrap.appendChild(msg);

    function put(node, markup, alt) {
      KL.ui.clear(node);
      var div = h('div', { role: 'img', 'aria-label': KL.i18n.plain(alt) });
      div.innerHTML = markup;
      var svg = div.firstChild;
      if (svg && svg.setAttribute) { svg.setAttribute('class', 'kl-svg'); svg.setAttribute('aria-hidden', 'true'); }
      node.appendChild(div);
    }
    function go(q) {
      if (q === st.q) return;
      var a = at(st.q), b = at(q), dir = q > st.q ? 'heat' : 'cool';
      st.q = q; st.history.push(b);
      draw(model.change(a, b), dir, a);
    }
    function draw(ch, dir, prev) {
      var r = at(st.q), name = STATE_NAME[r.state];
      put(sceneBox, sceneSvg(r), { vi: 'Nhiệt kế chỉ ' + deg(r.temp) + '. Mô hình 12 hạt và bình kín ở thể ' + name.vi + '.', en: 'The thermometer reads ' + deg(r.temp) + '. A model of 12 particles and a closed jar, ' + name.en + '.' });
      put(graphBox, graphSvg(st.history), { vi: 'Đồ thị nhiệt độ theo thời gian của các lần con đun và làm lạnh.', en: 'Graph of temperature against time for your heating and cooling.' });
      coolBtn.disabled = st.q <= 0;
      heatBtn.disabled = st.q >= MAXQ;
      KL.ui.clear(out);
      out.appendChild(bi({ vi: 'Nhiệt độ: ' + deg(r.temp), en: 'Temperature: ' + deg(r.temp) }, 'span', 'wk-value'));
      out.appendChild(bi({ vi: 'Thể: ' + name.vi, en: 'State: ' + name.en }, 'span', 'wk-value'));
      out.appendChild(bi({ vi: 'Rắn ' + r.solid + ' · lỏng ' + r.liquid + ' · khí ' + r.gas + ' (hạt)', en: 'Solid ' + r.solid + ' · liquid ' + r.liquid + ' · gas ' + r.gas + ' (particles)' }, 'span', 'wk-value'));
      var m, same = prev && prev.temp === r.temp;
      if (!dir) m = { vi: 'Nước đá ở −20 °C. Bấm “Đun nóng” để cấp nhiệt từng chút, rồi nhìn nhiệt kế và đồ thị.', en: 'Ice at −20 °C. Press “Heat” to add heat bit by bit, and watch the thermometer and the graph.' };
      else if (ch === 'melting' && r.solid === 0) m = { vi: 'Đá đã tan hết thành nước lỏng mà nhiệt độ vẫn là 0 °C. Đun tiếp thì nhiệt độ mới tăng.', en: 'All the ice has melted, and the temperature is still 0 °C. Only further heating raises it.' };
      else if (ch === 'boiling' && r.liquid === 0) m = { vi: 'Nước đã hoá hơi hết, nhiệt độ vẫn 100 °C. Bình kín nên hơi nước vẫn ở trong bình, nhưng mắt không thấy.', en: 'All the water has turned to vapour, still at 100 °C. The jar is closed, so the vapour is still inside, but you cannot see it.' };
      else if (ch === 'freezing' && r.liquid === 0) m = { vi: 'Nước đã đông đặc hết thành nước đá. Làm lạnh tiếp thì nhiệt độ mới giảm xuống dưới 0 °C.', en: 'All the water has frozen into ice. Only further cooling takes it below 0 °C.' };
      else if (ch === 'melting') m = { vi: 'Nước đá đang nóng chảy. Con vẫn đun mà nhiệt độ đứng yên ở 0 °C, cho tới khi đá tan hết.', en: 'The ice is melting. You keep heating, yet the temperature stays at 0 °C until all the ice has melted.' };
      else if (ch === 'freezing') m = { vi: 'Nước đang đông đặc. Con vẫn làm lạnh mà nhiệt độ đứng yên ở 0 °C, cho tới khi đông đặc hết.', en: 'The water is freezing. You keep cooling, yet the temperature stays at 0 °C until it has all frozen.' };
      else if (ch === 'boiling') m = { vi: 'Nước sôi ở 100 °C. Hạt hơi nước sinh ra cả trong lòng nước, thành bọt. Đun thêm, nhiệt độ vẫn đứng yên.', en: 'The water boils at 100 °C. Vapour forms inside the water too, as bubbles. More heat, but the temperature stays put.' };
      else if (ch === 'evaporation') m = { vi: 'Một hạt ở mặt nước đã thoát ra thành hơi: đó là sự bay hơi. Nước chưa sôi vẫn bay hơi.', en: 'One particle at the surface escaped as vapour: that is evaporation. Water evaporates without boiling.' };
      else if (ch === 'condensation') m = { vi: 'Hạt hơi nước chậm lại và gom về với nhau thành nước lỏng: đó là sự ngưng tụ.', en: 'Vapour particles slow down and gather into liquid water: that is condensation.' };
      else if (r.state === 'solid') m = dir === 'heat'
        ? { vi: 'Nước đá ấm dần lên. Các hạt vẫn xếp trật tự, chỉ rung mạnh hơn tại chỗ.', en: 'The ice warms up. The particles stay in order; they just shake harder in place.' }
        : { vi: 'Nước đá lạnh thêm. Các hạt vẫn ở chỗ cũ, rung yếu hơn.', en: 'The ice gets colder. The particles stay put and shake less.' };
      else if (r.state === 'gas' && dir === 'cool') m = { vi: 'Hơi nước nguội dần, các hạt bay chậm lại nhưng vẫn ở xa nhau.', en: 'The vapour cools down; its particles fly more slowly but are still far apart.' };
      else if (r.state === 'gas') m = { vi: 'Cả 12 hạt đã thành hơi nước, ở xa nhau và bay khắp bình. Hơi nước có thể nóng hơn 100 °C.', en: 'All 12 particles are now water vapour, far apart and flying all over the jar. Vapour can be hotter than 100 °C.' };
      else if (same && r.temp === MELT) m = { vi: 'Đá đã tan hết thành nước lỏng mà nhiệt độ vẫn là 0 °C.', en: 'All the ice has melted, and the temperature is still 0 °C.' };
      else m = dir === 'heat'
        ? { vi: 'Nước lỏng nóng dần lên, các hạt chuyển động nhanh hơn. Một hạt ở trên mặt nước là hơi nước đã bay hơi.', en: 'The liquid warms up and its particles move faster. The particle above the water is vapour that has evaporated.' }
        : { vi: 'Nước lỏng nguội dần, các hạt chuyển động chậm lại.', en: 'The liquid cools down and its particles slow down.' };
      KL.ui.clear(msg).appendChild(bi(m));
      if (dir === 'heat' && same && r.temp === MELT) ctx.done('plateau');
      if (r.state === 'liquid' && r.temp >= 50) ctx.done('evaporate');
      if (dir === 'heat' && same && r.temp === BOIL) ctx.done('boil');
      if (r.state === 'gas') ctx.done('gas');
      if (dir === 'cool' && (ch === 'condensation' || ch === 'freezing')) ctx.done('cool');
    }
    draw(null, null);
    return { destroy: function () {} };
  }
  heatLab.model = model;

  KL.registerWidget('c6-states/heat-lab', heatLab);
})(typeof window !== 'undefined' ? window : globalThis);
