/* [Opus] p9-mechanical-energy widgets.
 * "p9-mechanical-energy/slide": the energy slide. A child (20, 30 or 40 kg) starts at rest on top of a playground slide
 * (1, 2, 3 or 4 m high) and goes down in 4 equal height steps. Bars show Wt (PE), Wd (KE), their sum W and the heat.
 * Physics (g = 10 N/kg, as in the textbook exercises; ground = zero level of potential energy):
 *   Wt = P.h = 10.m.h        Wd = 1/2.m.v^2        W = Wd + Wt
 *   no friction:   W stays m.g.h0, so Wd = m.g.(h0 - h) and v = sqrt(2.g.(h0 - h))  (v does not depend on m)
 *   with friction: the slide is a straight slope whose run is 1,25 x its height; with a friction coefficient of 0,2 the heat is
 *                  0,2 x m.g x run = 0,25 x m.g x (h0 - h). So a quarter of every joule of PE lost becomes heat (illustrative).
 *                  Wd = 0,75.m.g.(h0 - h), v = sqrt(1,5.g.(h0 - h)); Wd + Wt + heat = m.g.h0 always.
 * Drawing rule: 1 m = 40 drawing units (height and run); energy bars 0,2 units per J, so 1600 J (40 kg from 4 m) = 320 units.
 * Pure model: KL.widgets['p9-mechanical-energy/slide'].model (no DOM, unit-tested). Numbers are rounded to 2 decimals.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var G = 10;            // N per kg
  var LOSS = 0.25;       // share of the lost PE that friction turns into heat (mu = 0,2 on a slope with run = 1,25 x height)
  var RUN = 1.25;        // horizontal run of the slide per metre of height
  var MASSES = [20, 30, 40], HEIGHTS = [1, 2, 3, 4], STEPS = 4;
  var PX_PER_M = 40, PX_PER_J = 0.2;

  function round2(x) { return Math.round(x * 100 + (x >= 0 ? 1e-9 : -1e-9)) / 100; }

  var model = {
    G: G, LOSS: LOSS, RUN: RUN, MASSES: MASSES, HEIGHTS: HEIGHTS, STEPS: STEPS, PX_PER_M: PX_PER_M, PX_PER_J: PX_PER_J,
    round2: round2,
    /** Kinetic energy in J: Wd = 1/2 . m . v^2 (m in kg, v in m/s). */
    kinetic: function (m, v) { return round2(0.5 * m * v * v); },
    /** Gravitational potential energy in J, ground = zero level: Wt = P.h = 10.m.h (g = 10 N/kg). */
    potential: function (m, h) { return round2(G * m * h); },
    /** Weight P = 10.m in N. */
    weight: function (m) { return round2(G * m); },
    /** Speed (m/s) after going down from height h0 to h, starting at rest. friction: false (default) = no friction. */
    speedAt: function (h0, h, friction) {
      var drop = Math.max(0, h0 - Math.max(0, h));
      return round2(Math.sqrt(2 * G * drop * (friction ? 1 - LOSS : 1)));
    },
    /** Height (m) after `step` of the STEPS equal steps down from h0. */
    heightAt: function (h0, step) { var k = Math.max(0, Math.min(STEPS, step)); return round2(h0 * (STEPS - k) / STEPS); },
    /** Energies (J) of mass m at height h after starting at rest at h0: { wt, wd, w, heat, v }. w = wt + wd; w + heat = m.g.h0. */
    state: function (m, h0, h, friction) {
      h = Math.max(0, Math.min(h0, h));
      var w0 = G * m * h0, wt = G * m * h, lost = w0 - wt, heat = friction ? LOSS * lost : 0, wd = lost - heat;
      return { wt: round2(wt), wd: round2(wd), w: round2(wt + wd), heat: round2(heat), v: model.speedAt(h0, h, friction) };
    },
    /** Number text with at most 2 decimals: Vietnamese decimal comma, English point; groups of 3 with a space from 5 digits on. */
    num: function (x, lang) {
      var s = String(round2(x)), neg = s.charAt(0) === '-', parts = s.replace('-', '').split('.'), int = parts[0];
      if (int.length >= 5) int = int.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
      return (neg ? '-' : '') + (parts.length > 1 ? int + (lang === 'en' ? '.' : ',') + parts[1] : int);
    }
  };

  /* colours shared with the lesson figures */
  var C_WT = '#2563eb', C_WD = '#ea580c', C_HEAT = '#dc2626', C_HEAT_SOFT = '#fecaca', C_V = '#15803d';
  var SLIDE = '#f59e0b', SLIDE_EDGE = '#b45309', METAL = '#64748b', GROUND = '#d6d3d1';

  function slide(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var st = { m: 20, h0: 2, friction: false, step: 0, bottoms: [] };
    var W = 400, H = 380, GY = 228, X_TOP = 96, BAR_X = 50, ROW = [262, 296, 330], BAR_H = 24;
    KL.ui.addStyle('p9-mechanical-energy', '.me9-lab .wk-seg button{min-height:46px;min-width:46px}.me9-lab .kl-svg{max-width:480px;display:block;margin:0 auto}' +
      '.me9-lab>.wk-controls,.me9-lab>.me9-go{margin-top:.8rem}.me9-go{display:flex;gap:.6rem;flex-wrap:wrap}.me9-go .wk-btn{min-height:48px;font-size:1rem}' +
      '.me9-key{display:inline-block;width:.9em;height:.9em;border-radius:3px;margin-right:.3em;vertical-align:-.1em}');
    var wrap = h('div.me9-lab');
    host.appendChild(wrap);

    var svg = S.create(W, H, { alt: { vi: 'Cầu trượt năng lượng: bạn nhỏ trượt xuống, các thanh thế năng, động năng và cơ năng thay đổi', en: 'Energy slide: a child slides down while the bars for potential, kinetic and mechanical energy change' } });
    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); st.step = 0; render(); } }, bi(o.label)));
        });
      }
      draw();
      var g = h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
      g.redraw = draw;
      return g;
    }
    var massSeg = seg({ vi: 'Khối lượng bạn nhỏ', en: 'Mass of the child' }, MASSES.map(function (m) { return { value: m, label: m + ' kg' }; }),
      function () { return st.m; }, function (v) { st.m = v; }, 'mass');
    var heightSeg = seg({ vi: 'Độ cao cầu trượt', en: 'Height of the slide' }, HEIGHTS.map(function (x) { return { value: x, label: x + ' m' }; }),
      function () { return st.h0; }, function (v) { st.h0 = v; }, 'height');
    var fricSeg = seg({ vi: 'Ma sát', en: 'Friction' }, [{ value: false, label: { vi: 'Tắt (bỏ qua)', en: 'Off (ignored)' } }, { value: true, label: { vi: 'Bật', en: 'On' } }],
      function () { return st.friction; }, function (v) { st.friction = v; }, 'friction');

    var stepBtn = h('button.wk-btn', { type: 'button', 'data-role': 'step', onclick: function () { if (st.step < STEPS) { st.step++; arrive(); render(); } } },
      bi({ vi: 'Trượt xuống một bước', en: 'Slide down one step' }));
    var topBtn = h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () { st.step = 0; render(); } },
      bi({ vi: 'Về đỉnh', en: 'Back to the top' }));

    wrap.appendChild(svg);
    wrap.appendChild(h('div.me9-go', null, [stepBtn, topBtn]));
    wrap.appendChild(readout);
    wrap.appendChild(msg);
    wrap.appendChild(h('div.wk-controls', null, [massSeg, heightSeg, fricSeg]));

    function lang() { var md = ctx.lang ? ctx.lang() : KL.i18n.getMode(); return md === 'en' ? 'en' : 'vi'; }
    function sym(key) { var en = lang() === 'en'; return { wt: en ? 'PE' : 'Wt', wd: en ? 'KE' : 'Wđ', w: 'W' }[key]; }
    function add(n) { svg.appendChild(n); return n; }

    /* a child sitting (s = size factor); (x, y) = the seat point on the slide; legs lie along the slope (rot degrees), body upright */
    function child(x, y, s, rot) {
      var g = el('g', { transform: 'translate(' + x + ',' + y + ')', 'data-role': 'child' });
      var legs = el('g', { transform: 'rotate(' + rot + ')' });
      legs.appendChild(el('rect', { x: -2 * s, y: -6 * s, width: 22 * s, height: 7 * s, rx: 3 * s, fill: '#1e3a8a' }));
      g.appendChild(legs);
      g.appendChild(el('rect', { x: -9 * s, y: -26 * s, width: 13 * s, height: 23 * s, rx: 5 * s, fill: '#7c3aed', transform: 'rotate(-12)' }));
      g.appendChild(el('circle', { cx: -7 * s, cy: -33 * s, r: 7.5 * s, fill: '#fcd9bd', stroke: '#c2410c', 'stroke-width': 1.5 }));
      return g;
    }
    function flame(cx, cy, k) {
      var g = el('g', { transform: 'translate(' + cx + ',' + cy + ') scale(' + k + ')' });
      g.appendChild(el('path', { d: 'M0,-11 C6,-4 8,1 6,6 C4,10 -4,10 -6,6 C-8,1 -5,-3 -2,-6 C-2,-3 0,-2 1,-3 C2,-6 1,-9 0,-11 Z', fill: '#f97316' }));
      g.appendChild(el('path', { d: 'M0,-2 C3,1 3,5 0,7 C-3,5 -3,1 0,-2 Z', fill: '#fde047' }));
      return g;
    }
    function bar(kind, x, J, row, fill, extra) {
      return el('rect', Object.assign({ class: 'ebar ebar-' + kind, 'data-j': J, x: x, y: ROW[row] - BAR_H / 2, width: Math.max(0, round2(J * PX_PER_J)), height: BAR_H, fill: fill }, extra || {}));
    }

    function drawSvg() {
      var hNow = model.heightAt(st.h0, st.step), r = model.state(st.m, st.h0, hNow, st.friction), w0 = model.potential(st.m, st.h0);
      var topY = GY - st.h0 * PX_PER_M, run = st.h0 * RUN * PX_PER_M, xEnd = X_TOP + run, ang = Math.atan2(st.h0, st.h0 * RUN) * 180 / Math.PI, i;
      S.clear(svg);
      add(el('rect', { x: 0, y: 0, width: W, height: H, rx: 16, fill: '#f8fafc' }));
      add(el('rect', { x: 0, y: GY, width: W, height: 16, fill: GROUND }));
      /* height ruler: one tick per metre */
      add(el('line', { x1: 30, y1: GY, x2: 30, y2: GY - 4 * PX_PER_M, stroke: '#334155', 'stroke-width': 2 }));
      for (i = 0; i <= 4; i++) {
        add(el('line', { x1: 24, y1: GY - i * PX_PER_M, x2: 36, y2: GY - i * PX_PER_M, stroke: '#334155', 'stroke-width': 2 }));
        add(el('text', { x: 20, y: GY - i * PX_PER_M + 6, 'text-anchor': 'end', 'font-size': 16, 'font-weight': 800, fill: '#334155', text: String(i) }));
      }
      add(el('text', { x: 42, y: GY - 4 * PX_PER_M - 8, 'font-size': 16, 'font-weight': 800, fill: '#334155', text: 'm' }));
      /* ladder and platform */
      add(el('line', { x1: X_TOP - 26, y1: GY, x2: X_TOP - 26, y2: topY - 14, stroke: METAL, 'stroke-width': 4 }));
      add(el('line', { x1: X_TOP - 6, y1: GY, x2: X_TOP - 6, y2: topY - 14, stroke: METAL, 'stroke-width': 4 }));
      for (var y = GY - 16; y > topY; y -= 16) add(el('line', { x1: X_TOP - 26, y1: y, x2: X_TOP - 6, y2: y, stroke: METAL, 'stroke-width': 3 }));
      add(el('rect', { x: X_TOP - 30, y: topY - 4, width: 32, height: 8, rx: 3, fill: SLIDE_EDGE }));
      /* the slope (straight, run = 1,25 x height) and a short flat exit */
      add(el('line', { x1: xEnd - run * 0.45, y1: GY, x2: xEnd - run * 0.45, y2: GY - st.h0 * PX_PER_M * 0.45, stroke: METAL, 'stroke-width': 4 }));
      add(el('path', { d: 'M' + X_TOP + ',' + topY + ' L' + xEnd + ',' + GY + ' L' + (xEnd + 30) + ',' + GY, fill: 'none', stroke: SLIDE, 'stroke-width': 8, 'stroke-linejoin': 'round', 'data-role': 'slope', 'data-h0': st.h0 }));
      add(el('path', { d: 'M' + X_TOP + ',' + (topY + 6) + ' L' + xEnd + ',' + (GY + 6), fill: 'none', stroke: SLIDE_EDGE, 'stroke-width': 2 }));
      /* earlier positions (faint) */
      for (i = 0; i < st.step; i++) {
        var hp = model.heightAt(st.h0, i);
        add(el('circle', { cx: X_TOP + (st.h0 - hp) * RUN * PX_PER_M, cy: GY - hp * PX_PER_M - 4, r: 4, fill: '#a78bfa' }));
      }
      /* the child now, its height line and its speed arrow (length proportional to v) */
      var cx = X_TOP + (st.h0 - hNow) * RUN * PX_PER_M, cy = GY - hNow * PX_PER_M, s = 0.85 + (st.m - 20) / 20 * 0.2;
      add(el('line', { x1: 30, y1: cy, x2: cx - 12, y2: cy, stroke: '#7c3aed', 'stroke-width': 2, 'stroke-dasharray': '5 4', 'data-role': 'h-line', 'data-h': hNow }));
      add(child(cx, cy - 3, s, hNow > 0 ? ang : 0));
      if (r.v > 0) {
        /* speed arrow ahead of the child, parallel to the track and just above it; length 6 units per m/s */
        var a1 = hNow > 0 ? ang * Math.PI / 180 : 0, dx = Math.cos(a1), dy = Math.sin(a1), nx = dy, ny = -dx, L = r.v * 6;
        var sx = cx + 26 * dx + 16 * nx, sy = cy + 26 * dy + 16 * ny, ex = sx + L * dx, ey = sy + L * dy, a2 = Math.atan2(ey - sy, ex - sx);
        add(el('line', { x1: sx, y1: sy, x2: round2(ex - 10 * Math.cos(a2)), y2: round2(ey - 10 * Math.sin(a2)), stroke: C_V, 'stroke-width': 5, 'stroke-linecap': 'round', 'data-role': 'v-arrow', 'data-v': r.v }));
        add(el('path', { d: 'M' + round2(ex) + ',' + round2(ey) + ' L' + round2(ex - 14 * Math.cos(a2) - 7 * Math.sin(a2)) + ',' + round2(ey - 14 * Math.sin(a2) + 7 * Math.cos(a2)) +
          ' L' + round2(ex - 14 * Math.cos(a2) + 7 * Math.sin(a2)) + ',' + round2(ey - 14 * Math.sin(a2) - 7 * Math.cos(a2)) + ' Z', fill: C_V }));
        add(el('text', { x: round2(ex - L * dx / 2 + 18 * nx), y: round2(ey - L * dy / 2 + 18 * ny), 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 800, fill: C_V, 'font-style': 'italic', text: 'v' }));
      }
      /* energy bars: one scale for every setting (0,2 per J) */
      [['wt', r.wt, 0, C_WT], ['wd', r.wd, 1, C_WD]].forEach(function (b) {
        add(el('text', { x: 10, y: ROW[b[2]] + 6, 'font-size': 18, 'font-weight': 800, fill: b[3], text: sym(b[0]) }));
        add(el('rect', { x: BAR_X, y: ROW[b[2]] - BAR_H / 2, width: 320, height: BAR_H, rx: 4, fill: '#eef2f7' }));
        add(bar(b[0], BAR_X, b[1], b[2], b[3]));
      });
      add(el('text', { x: 10, y: ROW[2] + 6, 'font-size': 18, 'font-weight': 800, fill: '#334155', text: sym('w') }));
      add(el('rect', { x: BAR_X, y: ROW[2] - BAR_H / 2, width: 320, height: BAR_H, rx: 4, fill: '#eef2f7' }));
      add(bar('w-wt', BAR_X, r.wt, 2, C_WT));
      add(bar('w-wd', BAR_X + round2(r.wt * PX_PER_J), r.wd, 2, C_WD));
      if (r.heat > 0) {
        var hx = BAR_X + round2(r.w * PX_PER_J), hw = round2(r.heat * PX_PER_J);
        add(bar('heat', hx, r.heat, 2, C_HEAT_SOFT, { stroke: C_HEAT, 'stroke-width': 2 }));
        if (hw >= 16) add(flame(hx + hw / 2, ROW[2] + 1, 0.95));
      }
      /* dashed frame = the mechanical energy at the start, W0 = 10.m.h0 */
      add(el('rect', { x: BAR_X, y: ROW[2] - BAR_H / 2 - 4, width: round2(w0 * PX_PER_J), height: BAR_H + 8, fill: 'none', stroke: '#334155', 'stroke-width': 2, 'stroke-dasharray': '6 4', 'data-role': 'w0', 'data-j': w0 }));
      add(el('line', { x1: BAR_X, y1: ROW[0] - 20, x2: BAR_X, y2: ROW[2] + 20, stroke: '#334155', 'stroke-width': 2 }));
      add(el('text', { x: BAR_X + 320, y: H - 12, 'text-anchor': 'end', 'font-size': 16, 'font-weight': 700, fill: '#64748b', text: '1600 J' }));
      add(el('line', { x1: BAR_X + 320, y1: ROW[2] + 18, x2: BAR_X + 320, y2: H - 30, stroke: '#94a3b8', 'stroke-width': 2 }));
      add(el('text', { x: BAR_X, y: H - 12, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 700, fill: '#64748b', text: '0' }));
    }

    function arrive() {
      if (st.step !== STEPS) return;
      var r = model.state(st.m, st.h0, 0, st.friction);
      st.bottoms.push({ m: st.m, h0: st.h0, friction: st.friction, v: r.v, wd: r.wd });
      var b = st.bottoms;
      if (!st.friction) ctx.done('bottom'); else ctx.done('friction');
      if (b.some(function (a) { return b.some(function (c) { return a.h0 === c.h0 && a.friction === c.friction && a.m !== c.m; }); })) ctx.done('mass');
      if (b.some(function (a) { return b.some(function (c) { return a.m === c.m && a.friction === c.friction && c.h0 === 4 * a.h0; }); })) ctx.done('double');
    }

    function render() {
      var N = model.num, hNow = model.heightAt(st.h0, st.step), r = model.state(st.m, st.h0, hNow, st.friction), w0 = model.potential(st.m, st.h0), m;
      massSeg.redraw(); heightSeg.redraw(); fricSeg.redraw();
      stepBtn.disabled = st.step >= STEPS;
      drawSvg();
      KL.ui.clear(readout);
      function val(vi, en, color) {
        var n = bi({ vi: vi, en: en }, 'span', 'wk-value');
        if (color) n.insertBefore(h('span.me9-key', { style: 'background:' + color }), n.firstChild);
        readout.appendChild(n);
      }
      val('h = ' + N(hNow, 'vi') + ' m', 'h = ' + N(hNow, 'en') + ' m');
      val('v = ' + N(r.v, 'vi') + ' m/s', 'v = ' + N(r.v, 'en') + ' m/s', C_V);
      val('Wt = 10 · ' + st.m + ' · ' + N(hNow, 'vi') + ' = ' + N(r.wt, 'vi') + ' J', 'PE = 10 × ' + st.m + ' × ' + N(hNow, 'en') + ' = ' + N(r.wt, 'en') + ' J', C_WT);
      val('Wđ = ' + N(r.wd, 'vi') + ' J', 'KE = ' + N(r.wd, 'en') + ' J', C_WD);
      val('W = Wt + Wđ = ' + N(r.w, 'vi') + ' J', 'W = PE + KE = ' + N(r.w, 'en') + ' J');
      if (st.friction) val('Nhiệt: ' + N(r.heat, 'vi') + ' J', 'Heat: ' + N(r.heat, 'en') + ' J', C_HEAT);
      if (st.step === 0) m = { vi: 'Ở đỉnh, bạn nhỏ chưa chuyển động nên Wđ = 0. Cơ năng lúc này toàn là thế năng: W = 10 · ' + st.m + ' · ' + st.h0 + ' = ' + N(w0, 'vi') + ' J. Bấm “Trượt xuống một bước”.',
        en: 'At the top the child is not moving yet, so KE = 0. All the mechanical energy is potential energy: W = 10 × ' + st.m + ' × ' + st.h0 + ' = ' + N(w0, 'en') + ' J. Press "Slide down one step".' };
      else if (!st.friction && st.step < STEPS) m = { vi: 'Thế năng đã giảm ' + N(w0 - r.wt, 'vi') + ' J và động năng tăng đúng ' + N(r.wd, 'vi') + ' J. Cơ năng vẫn là ' + N(r.w, 'vi') + ' J.',
        en: 'PE has dropped by ' + N(w0 - r.wt, 'en') + ' J and KE has grown by exactly ' + N(r.wd, 'en') + ' J. The mechanical energy is still ' + N(r.w, 'en') + ' J.' };
      else if (!st.friction) m = { vi: 'Ở chân cầu, Wt = 0 nhưng cơ năng không bằng 0: toàn bộ ' + N(r.w, 'vi') + ' J đã thành động năng, v = ' + N(r.v, 'vi') + ' m/s.',
        en: 'At the bottom PE = 0, but the mechanical energy is not 0: all ' + N(r.w, 'en') + ' J has become kinetic energy, v = ' + N(r.v, 'en') + ' m/s.' };
      else m = { vi: 'Thế năng đã giảm ' + N(w0 - r.wt, 'vi') + ' J nhưng động năng chỉ tăng ' + N(r.wd, 'vi') + ' J. Ma sát đã biến ' + N(r.heat, 'vi') + ' J thành nhiệt (phần tô đỏ), nên cơ năng giảm còn ' + N(r.w, 'vi') + ' J.',
        en: 'PE has dropped by ' + N(w0 - r.wt, 'en') + ' J but KE has grown by only ' + N(r.wd, 'en') + ' J. Friction has turned ' + N(r.heat, 'en') + ' J into heat (the red part), so the mechanical energy is down to ' + N(r.w, 'en') + ' J.' };
      KL.ui.clear(msg).appendChild(bi(m));
    }

    if (ctx.onLang) ctx.onLang(function () { drawSvg(); });
    render();
    return { destroy: function () {} };
  }
  slide.model = model;

  KL.registerWidget('p9-mechanical-energy/slide', slide);
})(typeof window !== 'undefined' ? window : globalThis);
