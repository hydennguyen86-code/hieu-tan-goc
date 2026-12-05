/* [Opus] p6-spring widgets.
 * "p6-spring/hang-lab", two modes:
 *  1. "spring": hang identical 50 g masses (buttons +/-) on a coil spring. Original length l0 = 8 cm, and every 50 g
 *     stretches it 2 cm (k = 0.04 cm per g), so l = l0 + k * m and the extension dl = l - l0 is proportional to m.
 *     Up to 300 g the spring always goes back to 8 cm. The 7th mass (350 g) is past the limit: the spring is
 *     overstretched, keeps a permanent extra 3 cm and is marked broken until "New spring" is pressed.
 *     These are illustrative numbers for one made-up spring (the lesson says so).
 *     Drawing rule: 1 cm = 8 drawing units, ruler zero = top of the spring, so the drawn spring is exactly l cm long.
 *  2. "arrow": choose a force (10-60 N) and a scale (1 square = 5, 10 or 20 N); the arrow is force / scale squares long,
 *     1 square = 24 drawing units, tail at the point of application on the cart.
 * Pure model (no DOM, unit-tested): KL.widgets['p6-spring/hang-lab'].model
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var L0 = 8;          // cm, original length of the spring
  var K = 0.04;        // cm of stretch per gram (2 cm per 50 g)
  var STEP = 50;       // g, one mass
  var LIMIT = 300;     // g, largest mass the spring takes and still springs back
  var MAX = 350;       // g, the widget stops at 7 masses (the 7th breaks the spring)
  var SET = 3;         // cm, permanent extra length after overstretching (illustrative)
  var FORCES = [10, 20, 30, 40, 50, 60];   // N
  var SCALES = [5, 10, 20];                // N per square

  function round(x, k) { var p = Math.pow(10, k == null ? 6 : k); return Math.round(x * p) / p; }

  var model = {
    L0: L0, K: K, STEP: STEP, LIMIT: LIMIT, MAX: MAX, SET: SET, FORCES: FORCES, SCALES: SCALES,
    /** Extension dl in cm for a hanging mass in g: dl = k * m (default k = 0.04 cm/g). Proportional to the mass. */
    stretch: function (massG, k) { return round((k == null ? K : k) * massG); },
    /** Length l in cm of the spring with a hanging mass: l = l0 + k * m. */
    length: function (L0cm, massG, k) { return round((L0cm == null ? L0 : L0cm) + model.stretch(massG, k)); },
    /** True while the mass is small enough for the spring to spring back (0 <= m <= 300 g). */
    withinLimit: function (massG) { return massG >= 0 && massG <= LIMIT; },
    /** Arrow length in scale units (cm or squares): force / scale, scale = newtons per unit. 30 N at 10 N per cm -> 3. */
    arrowLength: function (forceN, scale) { return scale > 0 ? round(forceN / scale) : NaN; },
    /** Length the widget draws: within the limit l0 + k m; once the spring is broken, l0 + SET + k m (illustrative). */
    drawnLength: function (massG, broken) { return round(model.length(L0, massG) + (broken ? SET : 0)); },
    /** One row of the results table: { m, l0, l, dl } in g and cm. */
    row: function (massG) { return { m: massG, l0: L0, l: model.length(L0, massG), dl: model.stretch(massG) }; },
    /** Rows for 0, 50, ..., up to maxG (default the limit). */
    table: function (maxG) { var out = []; for (var m = 0; m <= (maxG == null ? LIMIT : maxG); m += STEP) out.push(model.row(m)); return out; },
    /** Number text: Vietnamese decimal comma, English decimal point. */
    num: function (x, lang) { var s = String(round(x, 3)); return lang === 'en' ? s : s.replace('.', ','); }
  };

  /* drawing constants shared by both modes */
  var W = 400, PX = 8, TOP = 44, SX = 160, RX = 262, H_SPRING = 380, UNIT = 24, H_ARROW = 250;
  var STEEL = '#475569', RED = '#dc2626', BLUE = '#2563eb', INK = '#1e293b', MASS = '#64748b', MASS_EDGE = '#1e293b';

  /** Zigzag coil spring from (x, y0) straight down, exactly lenPx long (6-unit straight leads at both ends). */
  function springD(x, y0, lenPx, coils, amp, uneven) {
    var lead = 6, body = lenPx - 2 * lead, n = coils * 2, d = 'M' + x + ',' + y0 + ' L' + x + ',' + (y0 + lead), y = y0 + lead;
    for (var i = 1; i <= n; i++) {
      var f = i / n;
      if (uneven) f = f < 0.5 ? f * 0.6 : 0.3 + (f - 0.5) * 1.4;   // coils pulled apart in the lower half
      y = y0 + lead + body * f;
      d += ' L' + (i === n ? x : x + (i % 2 ? amp : -amp)) + ',' + round(y, 2);
    }
    return d + ' L' + x + ',' + (y0 + lenPx);
  }

  function hangLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, N = model.num;
    var st = { mode: 'spring', mass: 0, broken: false, seen: {}, force: 30, scale: 10, scalesForForce: {} };
    KL.ui.addStyle('p6-spring', '.sp6-lab .kl-svg{max-width:440px;display:block;margin:0 auto}.sp6-lab .wk-seg button,.sp6-lab .wk-btn{min-height:46px;min-width:52px}' +
      '.sp6-lab>.wk-controls,.sp6-lab>.wk-group{margin-top:.7rem}.sp6-row{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center}' +
      '.sp6-table{border-collapse:collapse;margin-top:.3rem;font-weight:700;font-size:.9rem}.sp6-table th,.sp6-table td{border:1px solid var(--line,#cbd5e1);padding:.2rem .6rem;text-align:center}' +
      '.sp6-broken{color:#dc2626}');
    var wrap = h('div.sp6-lab');
    host.appendChild(wrap);

    var svg = S.create(W, H_SPRING, { alt: { vi: 'Lò xo treo trên giá, bên cạnh có thước đo chiều dài; các quả nặng 50 g treo ở đầu dưới', en: 'A spring hanging from a stand next to a ruler; 50 g masses hang from its lower end' } });
    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var tbody = h('tbody');
    var tableBox = h('div.wk-group', null, [bi({ vi: 'Bảng ghi kết quả (lò xo chưa hỏng)', en: 'Results table (spring not broken)' }, 'span', 'wk-label'),
      h('table.sp6-table', { 'data-role': 'table' }, [h('thead', null, [h('tr', null, [
        h('th', null, [bi({ vi: 'm (g)', en: 'm (g)' })]), h('th', null, [bi({ vi: 'l₀ (cm)', en: 'l₀ (cm)' })]),
        h('th', null, [bi({ vi: 'l (cm)', en: 'l (cm)' })]), h('th', null, [bi({ vi: 'Δl = l − l₀ (cm)', en: 'Δl = l − l₀ (cm)' })])])]), tbody])]);

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); render(); } }, bi(o.label)));
        });
      }
      draw();
      var g = h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
      g.redraw = draw;
      return g;
    }
    function btn(label, role, fn) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: function () { fn(); render(); } }, bi(label)); }

    var modeSeg = seg({ vi: 'Chế độ', en: 'Mode' }, [{ value: 'spring', label: { vi: 'Treo quả nặng', en: 'Hang masses' } }, { value: 'arrow', label: { vi: 'Vẽ mũi tên lực', en: 'Draw a force arrow' } }],
      function () { return st.mode; }, function (v) { st.mode = v; }, 'mode');
    var addBtn = btn({ vi: '+ 1 quả 50 g', en: '+ one 50 g mass' }, 'add', function () { if (!st.broken && st.mass < MAX) addMass(); });
    var subBtn = btn({ vi: '− 1 quả 50 g', en: '− one 50 g mass' }, 'remove', function () { if (st.mass > 0) st.mass -= STEP; });
    var newBtn = btn({ vi: 'Thay lò xo mới', en: 'New spring' }, 'new', function () { st.broken = false; st.mass = 0; });
    var springControls = h('div.wk-group', null, [bi({ vi: 'Quả nặng (mỗi quả 50 g)', en: 'Masses (50 g each)' }, 'span', 'wk-label'), h('div.sp6-row', null, [addBtn, subBtn, newBtn])]);
    var forceSeg = seg({ vi: 'Độ lớn của lực', en: 'Size of the force' }, FORCES.map(function (f) { return { value: f, label: f + ' N' }; }),
      function () { return st.force; }, function (v) { st.force = v; noteArrow(); }, 'force');
    var scaleSeg = seg({ vi: 'Tỉ xích: 1 ô ứng với', en: 'Scale: 1 square stands for' }, SCALES.map(function (s) { return { value: s, label: s + ' N' }; }),
      function () { return st.scale; }, function (v) { st.scale = v; noteArrow(); }, 'scale');

    wrap.appendChild(modeSeg);
    wrap.appendChild(svg);
    wrap.appendChild(readout);
    wrap.appendChild(msg);
    wrap.appendChild(springControls);
    wrap.appendChild(h('div.wk-controls', null, [forceSeg, scaleSeg]));
    wrap.appendChild(tableBox);
    var arrowControls = forceSeg.parentNode;

    function addMass() {
      st.mass += STEP;
      if (!model.withinLimit(st.mass)) { st.broken = true; ctx.done('limit'); return; }
      st.seen[st.mass] = true;
      if (st.mass > 0) ctx.done('hang');
      var ms = Object.keys(st.seen).map(Number);
      if (ms.some(function (m) { return m > 0 && st.seen[2 * m]; })) ctx.done('double');
    }
    function noteArrow() {
      var k = String(st.force);
      st.scalesForForce[k] = st.scalesForForce[k] || {};
      st.scalesForForce[k][st.scale] = true;
      if (Object.keys(st.scalesForForce[k]).length >= 2) ctx.done('scale');
    }

    function add(nodes) { nodes.forEach(function (n) { svg.appendChild(n); }); }
    function label(x, y, text, opts) { svg.appendChild(S.biText(x, y, text, Object.assign({ size: 18, weight: 800, fill: INK }, opts || {}))); }

    function drawSpring() {
      var lcm = model.drawnLength(st.mass, st.broken), lenPx = lcm * PX, yEnd = TOP + lenPx, n = st.mass / STEP, i;
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H_SPRING);
      S.clear(svg);
      add([el('rect', { x: 0, y: 0, width: W, height: H_SPRING, rx: 16, fill: '#f8fafc' }),
        el('rect', { x: 30, y: 24, width: 12, height: H_SPRING - 44, fill: '#94a3b8' }),
        el('rect', { x: 14, y: H_SPRING - 22, width: 120, height: 12, rx: 4, fill: '#94a3b8' }),
        el('rect', { x: 30, y: TOP - 16, width: 230, height: 14, rx: 4, fill: '#94a3b8' }),
        el('rect', { x: SX - 8, y: TOP - 4, width: 16, height: 6, fill: '#334155' })]);
      /* ruler: zero level with the top of the spring, 1 cm = PX units, numbers every 4 cm */
      add([el('rect', { x: RX, y: TOP - 10, width: 34, height: 30 * PX + 20, rx: 4, fill: '#fde68a', stroke: '#b45309', 'stroke-width': 2 })]);
      for (i = 0; i <= 30; i++) {
        var yy = TOP + i * PX;
        svg.appendChild(el('line', { x1: RX, y1: yy, x2: RX + (i % 4 ? 8 : 16), y2: yy, stroke: '#78350f', 'stroke-width': i % 4 ? 1.5 : 2.5 }));
        if (i % 4 === 0) svg.appendChild(el('text', { x: RX + 42, y: yy + 6, 'font-size': 16, 'font-weight': 700, fill: '#78350f', text: String(i) }));
      }
      svg.appendChild(el('text', { x: RX + 17, y: TOP - 16, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 700, fill: '#78350f', text: 'cm' }));
      /* original length l0 (grey dashed) and the present length l (red dashed) read on the ruler */
      var y0 = TOP + L0 * PX;
      add([el('line', { x1: SX - 30, y1: y0, x2: RX, y2: y0, stroke: '#94a3b8', 'stroke-width': 2, 'stroke-dasharray': '6 5', 'data-role': 'l0-line' }),
        el('line', { x1: SX + 16, y1: yEnd, x2: RX, y2: yEnd, stroke: RED, 'stroke-width': 2.5, 'stroke-dasharray': '6 4', 'data-role': 'l-line' })]);
      if (st.mass > 0 || st.broken) {
        add([el('line', { x1: SX - 34, y1: y0, x2: SX - 34, y2: yEnd, stroke: BLUE, 'stroke-width': 4, 'data-role': 'dl', 'data-dl': round(lcm - L0, 3) }),
          el('line', { x1: SX - 42, y1: y0, x2: SX - 26, y2: y0, stroke: BLUE, 'stroke-width': 3 }),
          el('line', { x1: SX - 42, y1: yEnd, x2: SX - 26, y2: yEnd, stroke: BLUE, 'stroke-width': 3 })]);
        if (yEnd - y0 >= 20) label(SX - 46, (y0 + yEnd) / 2 + 6, 'Δl', { anchor: 'end', fill: BLUE });
      }
      svg.appendChild(el('path', { d: springD(SX, TOP, lenPx, 10, 12, st.broken), fill: 'none', stroke: st.broken ? RED : STEEL, 'stroke-width': 3, 'stroke-linejoin': 'round',
        class: 'spring', 'data-role': 'spring', 'data-len-cm': lcm, 'data-len-px': round(lenPx, 3) }));
      /* hook and masses: n identical discs, 14 units each */
      add([el('path', { d: 'M' + SX + ',' + yEnd + ' L' + SX + ',' + (yEnd + 8) + ' q8,0 8,6', fill: 'none', stroke: '#334155', 'stroke-width': 3 })]);
      for (i = 0; i < n; i++) {
        svg.appendChild(el('rect', { x: SX - 20, y: yEnd + 12 + i * 14, width: 40, height: 13, rx: 4, fill: MASS, stroke: MASS_EDGE, 'stroke-width': 2, class: 'mass' }));
      }
      if (st.broken) label(SX + 60, H_SPRING - 52, { vi: 'HỎNG', en: 'BROKEN' }, { fill: RED, size: 22 });
    }

    function drawArrow() {
      var units = model.arrowLength(st.force, st.scale), len = units * UNIT, x0 = 92, y = 150, i;
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H_ARROW);
      S.clear(svg);
      svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: H_ARROW, rx: 16, fill: '#f8fafc' }));
      /* scale legend: one square = st.scale N */
      add([el('rect', { x: 20, y: 26, width: UNIT, height: UNIT, fill: '#dbeafe', stroke: BLUE, 'stroke-width': 2 })]);
      label(52, 46, '= ' + st.scale + ' N', { anchor: 'start', fill: BLUE });
      /* cart; the tail of the arrow is the point of application on the cart */
      add([el('rect', { x: 18, y: y - 30, width: 74, height: 50, rx: 8, fill: '#fdba74', stroke: '#9a3412', 'stroke-width': 3 }),
        el('circle', { cx: 36, cy: y + 30, r: 10, fill: '#334155' }), el('circle', { cx: 74, cy: y + 30, r: 10, fill: '#334155' }),
        el('rect', { x: 10, y: y + 40, width: 380, height: 8, fill: '#d6d3d1' })]);
      /* squares along the arrow, 1 square = UNIT units */
      for (i = 0; i < 12; i++) svg.appendChild(el('rect', { x: x0 + i * UNIT, y: y - UNIT / 2, width: UNIT, height: UNIT, fill: i < units ? '#eff6ff' : 'none', stroke: '#cbd5e1', 'stroke-width': 1.5 }));
      var head = Math.min(16, len * 0.6), bx = x0 + len - head;
      add([el('line', { x1: x0, y1: y, x2: bx, y2: y, stroke: RED, 'stroke-width': 6, 'stroke-linecap': 'round' }),
        el('path', { d: 'M' + (x0 + len) + ',' + y + ' L' + bx + ',' + (y - 9) + ' L' + bx + ',' + (y + 9) + ' Z', fill: RED }),
        el('circle', { cx: x0, cy: y, r: 6, fill: INK, 'data-role': 'tail' }),
        el('line', { x1: x0, y1: y + 22, x2: x0 + len, y2: y + 22, stroke: 'none', class: 'force', 'data-role': 'arrow', 'data-n': st.force, 'data-scale': st.scale, 'data-units': units, 'data-len': round(len, 3) })]);
      label(Math.min(x0 + len, 360), y - 26, st.force + ' N', { fill: RED, anchor: x0 + len > 330 ? 'end' : 'middle' });
      label(x0, y + 78, { vi: 'điểm đặt', en: 'point of application' }, { size: 16, anchor: 'start', fill: INK });
    }

    function renderTable() {
      KL.ui.clear(tbody);
      Object.keys(st.seen).map(Number).concat([0]).filter(function (m, i, a) { return a.indexOf(m) === i; }).sort(function (a, b) { return a - b; }).forEach(function (m) {
        var r = model.row(m);
        tbody.appendChild(h('tr', { 'data-m': m }, [h('td', null, [bi(String(r.m))]), h('td', null, [bi(String(r.l0))]),
          h('td', null, [bi({ vi: N(r.l, 'vi'), en: N(r.l, 'en') })]), h('td', null, [bi({ vi: N(r.dl, 'vi'), en: N(r.dl, 'en') })])]));
      });
    }

    function render() {
      modeSeg.redraw(); forceSeg.redraw(); scaleSeg.redraw();
      var spring = st.mode === 'spring';
      springControls.style.display = spring ? '' : 'none';
      tableBox.style.display = spring ? '' : 'none';
      arrowControls.style.display = spring ? 'none' : '';
      addBtn.disabled = st.broken || st.mass >= MAX;
      subBtn.disabled = st.mass <= 0;
      newBtn.style.display = st.broken ? '' : 'none';
      KL.ui.clear(readout);
      var m;
      if (spring) {
        drawSpring();
        renderTable();
        var l = model.drawnLength(st.mass, st.broken), dl = round(l - L0, 3);
        readout.appendChild(bi({ vi: 'm = ' + st.mass + ' g', en: 'm = ' + st.mass + ' g' }, 'span', 'wk-value'));
        readout.appendChild(bi({ vi: 'l₀ = ' + L0 + ' cm', en: 'l₀ = ' + L0 + ' cm' }, 'span', 'wk-value'));
        readout.appendChild(bi({ vi: 'l = ' + N(l, 'vi') + ' cm', en: 'l = ' + N(l, 'en') + ' cm' }, 'span', 'wk-value'));
        readout.appendChild(bi({ vi: 'Δl = ' + N(l, 'vi') + ' − ' + L0 + ' = ' + N(dl, 'vi') + ' cm', en: 'Δl = ' + N(l, 'en') + ' − ' + L0 + ' = ' + N(dl, 'en') + ' cm' }, 'span', 'wk-value'));
        if (st.broken && st.mass > LIMIT) m = { vi: 'Quá giới hạn! Treo ' + st.mass + ' g là quá nặng (lò xo này chỉ chịu được ' + LIMIT + ' g). Lò xo dãn quá mức và hỏng. Con bỏ bớt quả nặng ra xem nó có co về ' + L0 + ' cm không.',
          en: 'Past the limit! ' + st.mass + ' g is too heavy (this spring only takes ' + LIMIT + ' g). It is overstretched and broken. Take masses off and see if it goes back to ' + L0 + ' cm.' };
        else if (st.broken) m = { vi: 'Lò xo đã hỏng: bỏ quả nặng ra mà nó vẫn dài hơn ' + L0 + ' cm, không co về như cũ. Bảng ghi không còn đúng với lò xo này. Con bấm "Thay lò xo mới".',
          en: 'The spring is broken: even with masses taken off it stays longer than ' + L0 + ' cm. The table no longer fits this spring. Press "New spring".' };
        else if (st.mass === 0) m = { vi: 'Lò xo chưa treo gì dài ' + L0 + ' cm. Đó là chiều dài ban đầu l₀. Con bấm "+ 1 quả 50 g" để treo quả nặng.',
          en: 'With nothing hanging, the spring is ' + L0 + ' cm long. That is its original length l₀. Press "+ one 50 g mass".' };
        else {
          var half = st.mass / 2;
          m = (half >= STEP && half % STEP === 0)
            ? { vi: 'Treo ' + st.mass + ' g, gấp đôi ' + half + ' g: độ dãn ' + N(dl, 'vi') + ' cm cũng gấp đôi ' + N(model.stretch(half), 'vi') + ' cm. Nhưng chiều dài ' + N(l, 'vi') + ' cm không gấp đôi ' + N(model.length(L0, half), 'vi') + ' cm.',
                en: st.mass + ' g is double ' + half + ' g: the extension ' + N(dl, 'en') + ' cm is also double ' + N(model.stretch(half), 'en') + ' cm. But the length ' + N(l, 'en') + ' cm is not double ' + N(model.length(L0, half), 'en') + ' cm.' }
            : { vi: 'Mỗi quả 50 g làm lò xo dãn thêm 2 cm. Treo ' + (st.mass / STEP) + ' quả thì Δl = ' + (st.mass / STEP) + ' × 2 = ' + N(dl, 'vi') + ' cm.',
                en: 'Each 50 g mass stretches the spring 2 cm more. ' + (st.mass / STEP) + (st.mass === STEP ? ' mass' : ' masses') + ' give Δl = ' + (st.mass / STEP) + ' × 2 = ' + N(dl, 'en') + ' cm.' };
        }
      } else {
        drawArrow();
        var u = model.arrowLength(st.force, st.scale);
        readout.appendChild(bi({ vi: 'Độ dài mũi tên = ' + st.force + ' : ' + st.scale + ' = ' + N(u, 'vi') + ' ô', en: 'Arrow length = ' + st.force + ' ÷ ' + st.scale + ' = ' + N(u, 'en') + ' squares' }, 'span', 'wk-value'));
        m = { vi: 'Gốc mũi tên đặt ở xe (điểm đặt). Phương nằm ngang, chiều từ trái sang phải. Đổi tỉ xích thì mũi tên dài ngắn khác, nhưng lực vẫn là ' + st.force + ' N.',
          en: 'The tail sits on the cart (point of application). The line is horizontal, pointing left to right. A new scale changes how long the arrow is, but the force is still ' + st.force + ' N.' };
      }
      KL.ui.clear(msg).appendChild(bi(m));
    }

    noteArrow();
    render();
    return { destroy: function () {} };
  }
  hangLab.model = model;

  KL.registerWidget('p6-spring/hang-lab', hangLab);
})(typeof window !== 'undefined' ? window : globalThis);
