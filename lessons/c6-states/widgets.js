/* [Opus] c6-states widgets (KHTN 6 Bài 10): "c6-states/heat-lab", the "lò nhiệt" (heat lab).
 *
 * A glass jar with a light movable piston lid keeping normal atmospheric pressure, 12 particles in the particle model.
 * Buttons only (no dragging): "Đun nóng" adds one portion of heat, "Làm lạnh" takes one away, "Làm lại" goes back to −20 °C.
 * Six points ask for a guess (rise, stay flat, drop) before the press that shows the result: 0 °C with ice (heat), 0 °C with all
 * ice melted (heat), 100 °C with water (heat), 100 °C with all water vaporised (heat), 100 °C with vapour (cool), 100 °C with all
 * vapour condensed (cool). Heat / Cool never pass an open point without a guess. The first guess counts: after a wrong one the point
 * is locked until another point is right; when every point left is wrong, all of them open again. "Start again" clears no guess.
 *
 * Pure model (no DOM, unit-tested): KL.widgets['c6-states/heat-lab'].model
 *   stateAt(tempC) -> 'solid' | 'solid-liquid' | 'liquid' | 'liquid-gas' | 'gas'   (pure water, normal air pressure)
 *   transition(from, to) -> 'melting' | 'freezing' | 'vaporisation' | 'condensation' | null
 *   heatingCurve(steps) -> [{ minute, temp, state, solid, liquid, gas }]
 *   at(q, dir), next(rec, dir), pointFor(rec, dir), change(rec1, rec2), arrange(solid, liquid, gas)
 *   draw.box(x, y, r, counts, opts), graphSvg(points, opts), sceneSvg(rec)
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var N = 12, TMIN = -20, TMAX = 120, MELT = 0, BOIL = 100;
  var MAXQ = 24;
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
  var SOLID = [];
  [9, 11, 13].forEach(function (y) { [4, 6, 8, 10].forEach(function (x) { SOLID.push([x, y]); }); });
  var LIQUID = [
    [1.25, 12.85], [3.5, 12.55], [5.75, 12.95], [8.05, 12.5], [10.4, 12.95], [12.75, 12.7],
    [2.3, 10.6], [4.85, 10.3], [6.95, 10.75], [9.6, 10.4], [11.9, 10.55],
    [5.8, 8.2]
  ];
  var GAS = [
    [6.3, 1.8], [12.4, 1.9], [2.2, 2.4], [9.6, 3.0], [5.2, 5.6], [12.0, 6.0],
    [1.9, 6.8], [8.6, 7.3], [12.6, 9.9], [7.0, 10.2], [3.4, 11.6], [10.3, 12.2]
  ];
  var GAS_DIR = [200, 225, 300, 240, 250, 160, 300, 160, 135, 100, 60, 0];
  var MIX = {
    3: [[8.6, 12.9], [11.0, 12.8], [9.9, 10.8]],
    6: [[8.4, 12.9], [10.7, 12.85], [12.9, 12.6], [9.5, 10.8], [11.9, 10.5], [3.0, 8.95]],
    9: [[8.4, 12.9], [10.7, 12.85], [12.9, 12.6], [2.6, 10.9], [5.0, 10.85], [7.3, 10.9], [9.6, 10.75], [11.95, 10.5], [6.2, 8.8]]
  };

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

  /* ---------------------------------------------------------------- the heat portions
   * q 0..2: ice −20, −10, 0 °C · 3..6: melting, 3 particles a press · 7..15: water 10..90 °C · 16: water reaches 100 °C
   * 17..22: boiling, up to 12 vapour particles · 23, 24: vapour 110, 120 °C.
   * dir 'heat' (default): one particle has evaporated from q = 7 on. dir 'cool': that particle has condensed too,
   * so on the way down the temperature leaves 100 °C only after ALL vapour has condensed. */
  function at(q, dir) {
    if (typeof q !== 'number' || q !== Math.floor(q) || q < 0 || q > MAXQ) throw new Error('q must be a whole number 0..' + MAXQ);
    var temp, solid = 0, liquid = 0, gas = 0;
    if (q <= 2) { temp = TMIN + 10 * q; solid = N; }
    else if (q <= 6) { temp = MELT; liquid = 3 * (q - 2); solid = N - liquid; }
    else if (q <= 16) { temp = 10 * (q - 6); gas = dir === 'cool' ? 0 : 1; liquid = N - gas; }
    else if (q <= 22) { temp = BOIL; gas = 2 * (q - 16); liquid = N - gas; }
    else { temp = BOIL + 10 * (q - 22); gas = N; }
    var state = solid === N ? 'solid' : gas === N ? 'gas' : solid ? 'solid-liquid' : temp === BOIL && gas ? 'liquid-gas' : 'liquid';
    return { q: q, minute: q, temp: temp, state: state, solid: solid, liquid: liquid, gas: gas, bubbles: dir !== 'cool' && temp === BOIL && liquid > 0 };
  }
  /** The record after one press; the same record at the two ends. */
  function next(rec, dir) {
    if (dir === 'heat') return rec.q >= MAXQ ? rec : at(rec.q + 1, 'heat');
    if (rec.q <= 0) return rec;
    if (rec.q === 16 && rec.gas) return at(16, 'cool');   // the last vapour condenses at 100 °C first
    return at(rec.q - 1, 'cool');
  }
  /** Which guess belongs to pressing dir now, or null. ANSWER: what the temperature then does. */
  var ANSWER = { 'melt-start': 'flat', 'melt-end': 'up', 'boil-start': 'flat', 'boil-end': 'up', 'cond-start': 'flat', 'cond-end': 'down' };
  function pointFor(rec, dir) {
    if (dir === 'heat' && rec.temp === MELT) return rec.solid ? 'melt-start' : 'melt-end';
    if (dir === 'heat' && rec.temp === BOIL) return rec.liquid ? 'boil-start' : 'boil-end';
    if (dir === 'cool' && rec.temp === BOIL) return rec.gas ? 'cond-start' : 'cond-end';
    return null;
  }

  var model = {
    N: N, TMIN: TMIN, TMAX: TMAX, MELT: MELT, BOIL: BOIL, MAXQ: MAXQ, STATE_NAME: STATE_NAME, CHANGE_NAME: CHANGE_NAME, ANSWER: ANSWER,
    stateAt: function (t) {
      if (typeof t !== 'number' || !isFinite(t)) throw new Error('temperature must be a number');
      return t < MELT ? 'solid' : t === MELT ? 'solid-liquid' : t < BOIL ? 'liquid' : t === BOIL ? 'liquid-gas' : 'gas';
    },
    transition: function (from, to) {
      var k = from + '>' + to;
      return { 'solid>liquid': 'melting', 'liquid>solid': 'freezing', 'liquid>gas': 'vaporisation', 'gas>liquid': 'condensation' }[k] || null;
    },
    at: at,
    heatingCurve: function (steps) {
      var n = Math.max(0, Math.min(MAXQ, Math.floor(steps))), out = [];
      for (var q = 0; q <= n; q++) out.push(at(q));
      return out;
    },
    change: function (a, b) {
      if (b.gas > a.gas) return a.temp === BOIL ? 'boiling' : 'evaporation';
      if (b.gas < a.gas) return 'condensation';
      if (b.solid < a.solid) return 'melting';
      if (b.solid > a.solid) return 'freezing';
      return null;
    },
    next: next,
    pointFor: pointFor,
    arrange: arrange
  };

  /* ---------------------------------------------------------------- drawing (strings, no DOM) */
  var INK = '#1e293b', GLASS = '#475569', P_FILL = '#38bdf8', P_LINE = '#0369a1', MUTED = '#64748b';
  function n1(v) { return +v.toFixed(1); }
  function T(x, y, vi, en, o) { return KL.svg.t(x, y, vi, en, o); }
  function head(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 5 + w;
    return '<path d="M' + n1(x1) + ',' + n1(y1) + ' L' + n1(x2) + ',' + n1(y2) + ' M' + n1(x2 - L * Math.cos(a - 0.55)) + ',' + n1(y2 - L * Math.sin(a - 0.55)) +
      ' L' + n1(x2) + ',' + n1(y2) + ' L' + n1(x2 - L * Math.cos(a + 0.55)) + ',' + n1(y2 - L * Math.sin(a + 0.55)) + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function dot(x, y, r, kind) {
    return '<circle class="particle p-' + kind + '" cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + r + '" fill="' + P_FILL + '" stroke="' + P_LINE + '" stroke-width="' + Math.max(1.5, n1(r / 6)) + '"/>';
  }
  function box(x, y, r, counts, opts) {
    opts = opts || {};
    var W = 14 * r, list = arrange(counts.solid || 0, counts.liquid || 0, counts.gas || 0), s = '', marks = '';
    s += '<rect class="pbox" x="' + x + '" y="' + y + '" width="' + W + '" height="' + W + '" rx="' + n1(r * 0.6) + '" fill="' + (opts.fill || '#ffffff') + '" stroke="' + GLASS + '" stroke-width="' + Math.max(2.5, n1(r / 3.5)) + '"/>';
    if (opts.motion) list.forEach(function (p) {
      var cx = x + p.x * r, cy = y + p.y * r, w = Math.max(2, n1(r / 4));
      if (p.kind === 'gas') {
        var a = GAS_DIR[p.slot] * Math.PI / 180;
        marks += head(cx + 1.15 * r * Math.cos(a), cy - 1.15 * r * Math.sin(a), cx + 2.3 * r * Math.cos(a), cy - 2.3 * r * Math.sin(a), '#7c3aed', w);
      } else if (p.kind === 'liquid' && p.y < 11.5 && p.slot % 2 === 0) {
        var d = p.slot % 4 === 0 ? 1 : -1;
        marks += head(cx - d * 0.2 * r, cy - 1.45 * r, cx + d * 1.1 * r, cy - 1.45 * r, '#0d9488', w);
      } else if (p.kind === 'solid' && p.y === 9 && counts.solid === N) {
        marks += '<path d="M' + n1(cx - 0.55 * r) + ',' + n1(cy - 1.35 * r) + ' q' + n1(0.55 * r) + ',' + n1(-0.45 * r) + ' ' + n1(1.1 * r) + ',0" fill="none" stroke="#b45309" stroke-width="' + w + '" stroke-linecap="round"/>';
      }
    });
    list.forEach(function (p) { s += dot(x + p.x * r, y + p.y * r, r, p.kind); });
    return '<g class="pbox-group" data-solid="' + (counts.solid || 0) + '" data-liquid="' + (counts.liquid || 0) + '" data-gas="' + (counts.gas || 0) + '">' + s + marks + '</g>';
  }

  /* letters: 23 units for Vietnamese and numbers, 18 for English, on a width of 400 */
  function num(x, y, s, color, anchor) { return '<text x="' + n1(x) + '" y="' + n1(y) + '" text-anchor="' + (anchor || 'end') + '" font-size="23" font-weight="800" fill="' + color + '">' + s + '</text>'; }
  var G = { x0: 110, x1: 384, y: function (t) { return n1(226 - (t - TMIN) * 200 / (TMAX - TMIN)); } };
  function graphSvg(points, opts) {
    opts = opts || {};
    var s = '<rect width="400" height="290" rx="16" fill="#f8fafc"/>', dx = (G.x1 - G.x0) / MAXQ;
    var first = points.length > MAXQ + 1 ? points.length - MAXQ - 1 : 0, pts = points.slice(first);
    s += '<line x1="' + G.x0 + '" y1="' + G.y(TMIN) + '" x2="' + G.x1 + '" y2="' + G.y(TMIN) + '" stroke="' + GLASS + '" stroke-width="2.5"/>';
    s += '<line x1="' + G.x0 + '" y1="' + G.y(TMAX) + '" x2="' + G.x0 + '" y2="' + G.y(TMIN) + '" stroke="' + GLASS + '" stroke-width="2.5"/>';
    [[BOIL, '#b91c1c'], [MELT, '#1d4ed8']].forEach(function (m) {
      s += '<line class="mark-' + m[0] + '" x1="' + G.x0 + '" y1="' + G.y(m[0]) + '" x2="' + G.x1 + '" y2="' + G.y(m[0]) + '" stroke="' + m[1] + '" stroke-width="1.5" stroke-dasharray="5 5"/>';
      s += num(G.x0 - 15, G.y(m[0]) + 8, m[0] + ' °C', m[1]);
    });
    s += num(G.x0 - 15, G.y(TMAX) + 8, String(TMAX), MUTED) + num(G.x0 - 15, G.y(TMIN) + 8, '−' + (-TMIN), MUTED);
    s += T(244, 254, 'thời gian (lần bấm)', 'time (presses)', { size: 23, fill: MUTED });
    if (opts.labels) {
      s += T(292, 160, 'nóng chảy', 'melting', { size: 23, weight: 800, fill: '#1d4ed8' });
      s += T(n1(G.x0 + 19.5 * dx), 82, 'sôi', 'boiling', { size: 23, weight: 800, fill: '#b91c1c' });
    }
    var COL = { 'solid': '#2563eb', 'solid-liquid': '#2563eb', 'liquid': '#0d9488', 'liquid-gas': '#b91c1c', 'gas': '#7c3aed' };
    for (var i = 1; i < pts.length; i++) {
      var a = pts[i - 1], b = pts[i], c = a.temp === b.temp ? (a.temp === MELT ? '#2563eb' : '#b91c1c') : COL[a.temp > b.temp ? a.state : b.state];
      s += '<line class="seg" x1="' + n1(G.x0 + (i - 1) * dx) + '" y1="' + G.y(a.temp) + '" x2="' + n1(G.x0 + i * dx) + '" y2="' + G.y(b.temp) + '" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/>';
    }
    if (pts.length) {
      var last = pts[pts.length - 1];
      s += '<circle class="now" cx="' + n1(G.x0 + (pts.length - 1) * dx) + '" cy="' + G.y(last.temp) + '" r="' + (opts.now === false ? 4 : 7) + '" fill="' + COL[last.state] + '" stroke="#ffffff" stroke-width="2"/>';
    }
    return '<svg viewBox="0 0 400 290" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  }

  /* glass jar with a light movable piston lid (keeps normal atmospheric pressure); bottom at b */
  function vap(x, y) { return '<circle class="vap" cx="' + n1(x) + '" cy="' + n1(y) + '" r="6" fill="none" stroke="' + MUTED + '" stroke-width="2.5" stroke-dasharray="4 3"/>'; }
  function flask(x, b, w, h, rec) {
    var s = '', inner = w - 8, full = h - 28;
    var waterH = n1(full * 0.62 * rec.liquid / N), iceH = n1(full * 0.62 * 1.09 * rec.solid / N);
    var lift = Math.round(14 * rec.gas / N);
    var pistonY = b - h + 22 - lift;
    if (rec.solid === N) {
      s += '<rect class="ice-block" x="' + (x + 4) + '" y="' + n1(b - 3 - iceH) + '" width="' + inner + '" height="' + iceH + '" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2.5"/>' +
        '<path d="M' + (x + 22) + ',' + n1(b - iceH + 8) + ' l12,16 l-4,14 M' + (x + w - 24) + ',' + n1(b - iceH + 14) + ' l-10,14" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>';
    } else {
      if (rec.liquid) s += '<rect class="water" x="' + (x + 4) + '" y="' + n1(b - 3 - waterH) + '" width="' + inner + '" height="' + waterH + '" fill="#7dd3fc" fill-opacity="0.75"/>' +
        '<line x1="' + (x + 4) + '" y1="' + n1(b - 3 - waterH) + '" x2="' + (x + w - 4) + '" y2="' + n1(b - 3 - waterH) + '" stroke="#0369a1" stroke-width="3"/>';
      /* the more ice is left, the taller the pieces: they stand on the floor at first and float later */
      var iceY = rec.solid === 9 ? 44 : rec.solid === 6 ? 32 : 20, iceTop = Math.min(b - 3 - iceY, n1(b - 3 - waterH - 6));
      for (var k = 0; k < Math.round(rec.solid / 3); k++) {
        s += '<rect class="ice" x="' + n1(x + 8 + k * (w - 12) / 3) + '" y="' + iceTop + '" width="' + n1((w - 12) / 3 - 4) + '" height="' + iceY + '" rx="4" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2.5"/>';
      }
      if (rec.bubbles) {   // boiling only: vapour that is cooled condenses without bubbles
        [[0.25, 0.3, 6], [0.62, 0.55, 5], [0.42, 0.75, 4], [0.78, 0.25, 4], [0.18, 0.7, 4]].forEach(function (p) {
          var cy = b - 3 - waterH * p[1];
          if (waterH * p[1] > p[2] + 3 && waterH * (1 - p[1]) > p[2] + 2) s += '<circle class="bubble" cx="' + n1(x + 4 + inner * p[0]) + '" cy="' + n1(cy) + '" r="' + p[2] + '" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>';
        });
      }
      var top = b - 3 - waterH, roomTop = pistonY + 10, room = top - roomTop;
      var ring = [[0.12, 0.08], [0.5, 0.14], [0.88, 0.08], [0.28, 0.36], [0.7, 0.32], [0.08, 0.62], [0.48, 0.6], [0.9, 0.56], [0.22, 0.88], [0.62, 0.86], [0.92, 0.9], [0.36, 0.7]];
      for (var g = 0; g < rec.gas && room > 14; g++) s += vap(x + 10 + (inner - 12) * ring[g][0], roomTop + 6 + (room - 12) * ring[g][1]);
    }
    s += '<path class="vessel" d="M' + x + ',' + (b - h + 4) + ' L' + x + ',' + b + ' L' + (x + w) + ',' + b + ' L' + (x + w) + ',' + (b - h + 4) + '" fill="none" stroke="' + GLASS + '" stroke-width="4" stroke-linejoin="round"/>';
    /* light movable piston lid inside the cylinder + short handle */
    s += '<rect class="lid" x="' + (x + 3) + '" y="' + pistonY + '" width="' + (w - 6) + '" height="7" rx="2" fill="#64748b" stroke="' + INK + '" stroke-width="1.5"/>';
    s += '<rect x="' + n1(x + w / 2 - 3) + '" y="' + (pistonY - 12) + '" width="6" height="12" fill="#94a3b8"/>';
    s += '<rect x="' + n1(x + w / 2 - 14) + '" y="' + (pistonY - 16) + '" width="28" height="5" rx="2" fill="' + GLASS + '"/>';
    return s;
  }

  function thermoY(t) { return n1(226 - (t - TMIN) * 146 / (TMAX - TMIN)); }
  function thermometer(x, t) {
    var ty = thermoY(t), s = '';
    s += '<rect x="' + (x - 10) + '" y="72" width="20" height="166" rx="10" fill="#ffffff" stroke="' + GLASS + '" stroke-width="3"/>';
    s += '<rect class="mercury" x="' + (x - 5) + '" y="' + ty + '" width="10" height="' + n1(242 - ty) + '" fill="#ef4444"/>';
    s += '<circle cx="' + x + '" cy="246" r="14" fill="#ef4444" stroke="' + GLASS + '" stroke-width="3"/>';
    for (var d = TMIN; d <= TMAX; d += 10) {
      var big = d === MELT || d === BOIL;
      s += '<line x1="' + (x + 10) + '" y1="' + thermoY(d) + '" x2="' + (x + (big ? 24 : 17)) + '" y2="' + thermoY(d) + '" stroke="' + GLASS + '" stroke-width="' + (big ? 3 : 2) + '"/>';
    }
    return s + num(x + 32, thermoY(BOIL) + 8, '100 °C', '#b91c1c', 'start') + num(x + 32, thermoY(MELT) + 8, '0 °C', '#1d4ed8', 'start');
  }
  function deg(t) { return (t < 0 ? '−' + (-t) : String(t)) + ' °C'; }
  function sceneSvg(rec) {
    var bg = rec.temp < 0 ? '#eff6ff' : rec.temp > 20 ? '#fff7ed' : '#f8fafc', name = STATE_NAME[rec.state];
    var s = '<rect width="400" height="284" rx="16" fill="' + bg + '"/>';
    s += T(200, 32, 'Thể ' + name.vi + ' · ' + deg(rec.temp), name.en.charAt(0).toUpperCase() + name.en.slice(1) + ' · ' + deg(rec.temp), { size: 23, weight: 800, fill: INK });
    s += thermometer(25, rec.temp);
    s += box(154, 80, 9, rec, { motion: true, fill: '#ffffff' });
    s += flask(302, 210, 82, 126, rec);
    s += T(217, 240, 'hạt nước', 'particles', { size: 23, fill: MUTED });
    s += T(342, 240, 'nắp nhẹ', 'light lid', { size: 23, fill: MUTED });
    return '<svg viewBox="0 0 400 284" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  }

  model.draw = { box: box, dot: dot, head: head, vap: vap, flask: flask, thermometer: thermometer, thermoY: thermoY };
  model.graphSvg = graphSvg;
  model.sceneSvg = sceneSvg;

  /* ---------------------------------------------------------------- widget */
  function heatLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var START = at(0, 'cool');
    /* mark[point]: 'right' for good, 'wrong' = locked; guess[point]: chosen, not yet tried;
       rest: the point just got wrong, not asked again before the temperature has changed */
    var st = { rec: START, history: [START], ask: null, mark: {}, guess: {}, rest: null };
    var POINTS = Object.keys(ANSWER);
    KL.ui.addStyle('c6-states', '.c6s-lab .wk-btn{min-height:48px;font-size:1rem;padding:.35rem .9rem}.c6s-lab .wk-btn:disabled{opacity:.35;cursor:not-allowed}' +
      '.c6s-row{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:.6rem}.c6s-figs{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:.6rem}' +
      '.c6s-fig{max-width:520px;width:100%;margin:0 auto}' +
      '.c6s-pred{margin-top:.6rem;padding:.6rem .8rem;border-radius:12px;background:#fefce8;border:2px solid #eab308;display:flex;flex-direction:column;gap:.45rem}' +
      '.c6s-pred[data-active="0"]{background:#f8fafc;border-color:#cbd5e1}');
    var wrap = h('div.c6s-lab');
    host.appendChild(wrap);
    var sceneBox = h('div.c6s-fig', { 'data-role': 'scene' }), graphBox = h('div.c6s-fig', { 'data-role': 'graph' });
    var out = h('div.wk-readout', { 'data-role': 'readout' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var coolBtn = h('button.wk-btn', { type: 'button', 'data-role': 'cool', onclick: function () { press('cool'); } }, bi({ vi: 'Làm lạnh', en: 'Cool' }));
    var heatBtn = h('button.wk-btn', { type: 'button', 'data-role': 'heat', onclick: function () { press('heat'); } }, bi({ vi: 'Đun nóng', en: 'Heat' }));
    var resetBtn = h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () { st.rec = START; st.history = [START]; st.ask = st.rest = null; draw(START_MSG); } },
      bi({ vi: 'Làm lại từ nước đá', en: 'Start again with ice' }));

    var predLabel = h('div', { 'data-role': 'predict-label' });
    var predBtns = {};
    var predSpecs = [
      { id: 'up', label: { vi: 'Tăng', en: 'Rise' } },
      { id: 'flat', label: { vi: 'Đứng yên', en: 'Stay flat' } },
      { id: 'down', label: { vi: 'Giảm', en: 'Drop' } }
    ];
    var predRow = h('div.wk-seg', { 'data-role': 'predict-row' }, predSpecs.map(function (sp) {
      var b = h('button.wk-btn', { type: 'button', 'data-role': 'pred-' + sp.id, 'data-pred': sp.id, 'aria-pressed': 'false', onclick: function () { choosePred(sp.id); } }, bi(sp.label));
      predBtns[sp.id] = b;
      return b;
    }));
    var predWrap = h('div.c6s-pred', { 'data-role': 'predict-wrap', 'data-active': '0' }, [predLabel, predRow]);

    wrap.appendChild(h('div.c6s-figs', null, [sceneBox, graphBox]));
    wrap.appendChild(h('div.c6s-row', null, [coolBtn, heatBtn, resetBtn]));
    wrap.appendChild(predWrap);
    wrap.appendChild(out);
    wrap.appendChild(msg);

    var START_MSG = { vi: 'Nước đá ở −20 °C. Bấm “Đun nóng” để cấp nhiệt từng chút, rồi nhìn nhiệt kế và đồ thị.', en: 'Ice at −20 °C. Press “Heat” to add heat bit by bit, and watch the thermometer and the graph.' };
    var ASK = {
      'melt-start': { vi: 'Trong bình còn nước đá ở 0 °C. Đun nóng tiếp thì nhiệt độ sẽ thế nào?', en: 'There is ice in the jar at 0 °C. If you heat on, what will the temperature do?' },
      'melt-end': { vi: 'Trong bình chỉ có nước lỏng ở 0 °C. Đun nóng tiếp thì nhiệt độ sẽ thế nào?', en: 'There is only liquid water in the jar at 0 °C. If you heat on, what will the temperature do?' },
      'boil-start': { vi: 'Trong bình còn nước lỏng ở 100 °C. Đun nóng tiếp thì nhiệt độ sẽ thế nào?', en: 'There is liquid water in the jar at 100 °C. If you heat on, what will the temperature do?' },
      'boil-end': { vi: 'Trong bình chỉ có hơi nước ở 100 °C. Đun nóng tiếp thì nhiệt độ sẽ thế nào?', en: 'There is only water vapour in the jar at 100 °C. If you heat on, what will the temperature do?' },
      'cond-start': { vi: 'Trong bình còn hơi nước ở 100 °C. Làm lạnh tiếp thì nhiệt độ sẽ thế nào?', en: 'There is water vapour in the jar at 100 °C. If you cool on, what will the temperature do?' },
      'cond-end': { vi: 'Trong bình chỉ có nước lỏng ở 100 °C. Làm lạnh tiếp thì nhiệt độ sẽ thế nào?', en: 'There is only liquid water in the jar at 100 °C. If you cool on, what will the temperature do?' }
    };
    function labelOf(id) { return predSpecs.filter(function (sp) { return sp.id === id; })[0].label; }
    function btnName(dir) { return dir === 'heat' ? { vi: '“Đun nóng”', en: '“Heat”' } : { vi: '“Làm lạnh”', en: '“Cool”' }; }
    function dirOf(point) { return point.slice(0, 4) === 'cond' ? 'cool' : 'heat'; }
    function say(m) { KL.ui.clear(msg).appendChild(bi(m)); }

    function updatePredUI() {
      var chosen = st.ask ? st.guess[st.ask] : null, text = st.ask ? ASK[st.ask]
        : POINTS.some(function (p) { return st.mark[p] === 'wrong'; }) ? { vi: 'Mốc đoán chưa đúng sẽ mở lại khi con đoán đúng ở một mốc khác.', en: 'A point you got wrong opens again after you get another point right.' }
          : { vi: 'Ở 0 °C và 100 °C, câu hỏi dự đoán hiện ở đây.', en: 'At 0 °C and 100 °C a question for you appears here.' };
      predWrap.setAttribute('data-active', st.ask ? '1' : '0');
      KL.ui.clear(predLabel).appendChild(bi(text));
      predSpecs.forEach(function (sp) {
        predBtns[sp.id].setAttribute('aria-pressed', chosen === sp.id ? 'true' : 'false');
        predBtns[sp.id].disabled = !st.ask || !!chosen;
      });
    }

    function choosePred(choice) {
      if (!st.ask || st.guess[st.ask]) return;
      st.guess[st.ask] = choice;
      updatePredUI();
      var c = labelOf(choice), b = btnName(dirOf(st.ask));
      say({ vi: 'Con đoán “' + c.vi + '”. Bấm ' + b.vi + ' để xem kết quả.', en: 'You predicted “' + c.en + '”. Press ' + b.en + ' to see the result.' });
      var go = dirOf(st.ask) === 'heat' ? heatBtn : coolBtn;
      if (go.focus) go.focus({ preventScroll: true });
    }

    function put(node, markup, alt) {
      KL.ui.clear(node);
      var div = h('div', { role: 'img', 'aria-label': KL.i18n.plain(alt) });
      div.innerHTML = markup;
      var svg = div.firstChild;
      if (svg && svg.setAttribute) { svg.setAttribute('class', 'kl-svg'); svg.setAttribute('aria-hidden', 'true'); }
      node.appendChild(div);
    }

    function press(dir) {
      var a = st.rec, b = next(a, dir), point = pointFor(a, dir), head = null;
      if (b === a) return;
      if (isOpen(point)) {
        if (!st.guess[point]) {   // the result waits for the guess
          st.ask = point; updatePredUI();
          var n = btnName(dir);
          say({ vi: 'Con chọn dự đoán ở khung bên trên trước, rồi bấm ' + n.vi + '.', en: 'Choose your prediction in the box above first, then press ' + n.en + '.' });
          return;
        }
        head = resolve(point);
      }
      st.rec = b; st.history.push(b);
      var ahead = pointFor(b, dir);
      if (b.temp !== a.temp) st.rest = null;
      st.ask = isOpen(ahead) ? ahead : null;
      var m = tell(a, b, dir);
      draw(head ? { vi: head.vi + ' ' + m.vi, en: head.en + ' ' + m.en } : m);
      if (b.state === 'liquid' && b.temp >= 50 && b.gas === 1) ctx.done('evaporate');
      if (b.gas === N) ctx.done('gas');
      if (right('melt-start', 'melt-end')) ctx.done('plateau');
      if (right('boil-start', 'boil-end')) ctx.done('boil');
      if (right('cond-start', 'cond-end')) ctx.done('cool');
    }

    function isOpen(p) { return !!p && !st.mark[p] && st.rest !== p; }
    function right(p1, p2) { return st.mark[p1] === 'right' && st.mark[p2] === 'right'; }

    function resolve(point) {
      var g = st.guess[point], real = ANSWER[point];
      delete st.guess[point];
      if (g === real) {
        st.mark[point] = 'right';
        POINTS.forEach(function (p) { if (st.mark[p] === 'wrong') delete st.mark[p]; });
        return { vi: 'Dự đoán của con đúng.', en: 'Your prediction is right.' };
      }
      st.mark[point] = 'wrong'; st.rest = point;
      var x = labelOf(g), y = labelOf(real), all = POINTS.every(function (p) { return st.mark[p]; });
      if (all) POINTS.forEach(function (p) { if (st.mark[p] === 'wrong') delete st.mark[p]; });
      return {
        vi: 'Con đoán “' + x.vi + '”, kết quả là “' + y.vi + '”. ' + (all ? 'Các mốc chưa đúng đã mở lại, con quay lại đó để đoán.' : 'Con đoán đúng ở một mốc khác rồi hãy quay lại.'),
        en: 'You predicted “' + x.en + '”; the result is “' + y.en + '”. ' + (all ? 'The points you got wrong are open again; go back to them.' : 'Get another point right, then come back.')
      };
    }

    /** What the last press did. It never tells what the next press will do, and never asks for a guess. */
    function tell(a, b, dir) {
      var ch = model.change(a, b);
      if (ch === 'melting') return b.solid ? { vi: 'Đá đang tan, nhiệt độ vẫn 0 °C. Con đun tiếp.', en: 'The ice is melting, still at 0 °C. Keep heating.' }
        : { vi: 'Đá vừa tan hết thành nước lỏng. Nhiệt kế đang chỉ 0 °C.', en: 'All the ice has just melted into liquid water. The thermometer reads 0 °C.' };
      if (ch === 'boiling') return b.liquid ? { vi: 'Nước đang sôi, nhiệt độ vẫn 100 °C. Con đun tiếp.', en: 'The water is boiling, still at 100 °C. Keep heating.' }
        : { vi: 'Nước vừa hoá hơi hết. Nhiệt kế đang chỉ 100 °C. Nắp nhẹ giữ hơi nước trong bình, nhưng mắt không thấy hơi nước.', en: 'All the water has just become vapour. The thermometer reads 100 °C. The light lid keeps the vapour inside, but you cannot see it.' };
      if (ch === 'evaporation') return { vi: 'Nước ấm lên ' + deg(b.temp) + '. Một hạt ở mặt nước đã thoát ra thành hơi: đó là sự bay hơi. Nước chưa sôi vẫn bay hơi.', en: 'The water warms up to ' + deg(b.temp) + '. One particle at the surface escaped as vapour: that is evaporation. Water evaporates without boiling.' };
      if (ch === 'condensation') return b.temp < BOIL ? { vi: 'Nước nguội đi. Hạt hơi nước trong bình cũng ngưng tụ, trở về nước lỏng.', en: 'The water cools down. The vapour particle in the jar condenses too, back into the liquid.' }
        : b.gas ? { vi: 'Các hạt hơi nước gom lại thành nước lỏng: đó là sự ngưng tụ. Nhiệt độ vẫn 100 °C. Con làm lạnh tiếp.', en: 'Vapour particles gather into liquid water: that is condensation. Still at 100 °C. Keep cooling.' }
          : { vi: 'Hơi nước vừa ngưng tụ hết thành nước lỏng. Nhiệt kế đang chỉ 100 °C.', en: 'All the vapour has just condensed into liquid water. The thermometer reads 100 °C.' };
      if (ch === 'freezing') return b.liquid ? { vi: 'Nước đang đông đặc, nhiệt độ vẫn 0 °C. Con làm lạnh tiếp.', en: 'The water is freezing, still at 0 °C. Keep cooling.' }
        : { vi: 'Nước vừa đông đặc hết thành nước đá. Nhiệt kế đang chỉ 0 °C.', en: 'All the water has just frozen into ice. The thermometer reads 0 °C.' };
      if (b.state === 'solid') return b.temp === MELT ? { vi: 'Nước đá vừa ấm lên tới 0 °C.', en: 'The ice has just warmed up to 0 °C.' }
        : dir === 'heat' ? { vi: 'Nước đá ấm dần lên. Các hạt vẫn xếp trật tự, chỉ rung mạnh hơn tại chỗ.', en: 'The ice warms up. The particles stay in order; they just shake harder in place.' }
          : { vi: 'Nước đá lạnh thêm. Các hạt vẫn ở chỗ cũ, rung yếu hơn.', en: 'The ice gets colder. The particles stay put and shake less.' };
      if (b.state === 'gas') return b.temp === BOIL ? { vi: 'Hơi nước vừa nguội xuống tới 100 °C.', en: 'The vapour has just cooled down to 100 °C.' }
        : dir === 'heat' ? { vi: 'Hơi nước nóng lên ' + deg(b.temp) + ', các hạt bay nhanh hơn và vẫn ở xa nhau.', en: 'The vapour warms up to ' + deg(b.temp) + '; its particles fly faster and stay far apart.' }
          : { vi: 'Hơi nước nguội dần, các hạt bay chậm lại nhưng vẫn ở xa nhau.', en: 'The vapour cools down; its particles fly more slowly but are still far apart.' };
      if (b.temp === BOIL) return { vi: 'Nước vừa tới 100 °C và bắt đầu sôi (áp suất thường).', en: 'The water has just reached 100 °C and starts to boil (normal air pressure).' };
      if (b.temp === MELT) return { vi: 'Nước lỏng vừa nguội xuống tới 0 °C.', en: 'The liquid water has just cooled down to 0 °C.' };
      return dir === 'heat' ? { vi: 'Nước lỏng nóng dần lên, các hạt chuyển động nhanh hơn. Hạt ở trên mặt nước là hơi nước đã bay hơi.', en: 'The liquid warms up and its particles move faster. The particle above the water is vapour that has evaporated.' }
        : { vi: 'Nước lỏng nguội dần, các hạt chuyển động chậm lại.', en: 'The liquid cools down and its particles slow down.' };
    }

    function draw(m) {
      var r = st.rec, name = STATE_NAME[r.state];
      put(sceneBox, sceneSvg(r), { vi: 'Nhiệt kế chỉ ' + deg(r.temp) + '. Mô hình 12 hạt và bình nắp pít-tông nhẹ ở thể ' + name.vi + '.', en: 'The thermometer reads ' + deg(r.temp) + '. A model of 12 particles and a light-piston jar, ' + name.en + '.' });
      put(graphBox, graphSvg(st.history), { vi: 'Đồ thị nhiệt độ theo thời gian của các lần con đun và làm lạnh.', en: 'Graph of temperature against time for your heating and cooling.' });
      coolBtn.disabled = r.q <= 0;
      heatBtn.disabled = r.q >= MAXQ;
      updatePredUI();
      KL.ui.clear(out);
      out.appendChild(bi({ vi: 'Nhiệt độ: ' + deg(r.temp), en: 'Temperature: ' + deg(r.temp) }, 'span', 'wk-value'));
      out.appendChild(bi({ vi: 'Thể: ' + name.vi, en: 'State: ' + name.en }, 'span', 'wk-value'));
      out.appendChild(bi({ vi: 'Rắn ' + r.solid + ' · lỏng ' + r.liquid + ' · khí ' + r.gas + ' (hạt)', en: 'Solid ' + r.solid + ' · liquid ' + r.liquid + ' · gas ' + r.gas + ' (particles)' }, 'span', 'wk-value'));
      say(m);
    }
    draw(START_MSG);
    return { destroy: function () {} };
  }
  heatLab.model = model;

  KL.registerWidget('c6-states/heat-lab', heatLab);
})(typeof window !== 'undefined' ? window : globalThis);
