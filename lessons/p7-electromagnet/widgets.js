/* p7-electromagnet widgets: build a simple electromagnet (KHTN 7 KNTT, Bai 20).
 *
 * "p7-electromagnet/bench": a straight wire or a coil wound on a core, 1..3 cells in series and a switch.
 * The child changes ONE thing at a time (wire/coil, turns, cells, core, current direction, switch) and watches
 * the paper clips at the tip and the compass needle. The needle's deflection from north depends on the strength.
 *
 * Model conventions (stated in the lesson, not laws of nature):
 *   - the current is assumed to rise with the number of cells and to stay about the same when a few tens of
 *     turns are added (short, thin-wire coil on a good cell). In reality the longer wire resists the current a
 *     little, so the real gain from extra turns is smaller; the lesson says so;
 *   - "strength" = coreFactor x turns x cells, an arbitrary unit used only to compare setups;
 *   - clips held = floor(strength / 20), capped at 12;
 *   - soft iron keeps almost no magnetism once the current is off, so clips = 0 when the switch is open;
 *   - wood and air are both non-magnetic, so they share the same small factor;
 *   - compass: Earth's field is a fixed pull towards north (strength 30 on this scale); the needle turns away from north by
 *     atan(strength / 30). A straight wire has strength 1 per cell (always below any coil with the same cells) but the compass sits right under it, so its own reference is 3.
 *   - heat gauge: closed switch heats the cell (faster with more cells), open switch lets it cool. Illustrative only.
 * The pure model is exposed as KL.widgets['p7-electromagnet/bench'].model for unit tests.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var DEG = 180 / Math.PI;

  var model = {
    TURNS_MIN: 20, TURNS_MAX: 80, TURNS_STEP: 10,
    CELLS_MIN: 1, CELLS_MAX: 3,
    CORES: { iron: 1, wood: 0.1, air: 0.1 },
    CLIP_UNIT: 20, CLIP_MAX: 12,
    EARTH_REF: 30, WIRE_REF: 3, WIRE_PER_CELL: 1,
    clampTurns: function (n) {
      var s = Math.round(n / model.TURNS_STEP) * model.TURNS_STEP;
      return Math.max(model.TURNS_MIN, Math.min(model.TURNS_MAX, s));
    },
    clampCells: function (n) { return Math.max(model.CELLS_MIN, Math.min(model.CELLS_MAX, Math.round(n))); },
    /** Convention strength of the coil; 0 as soon as the current is off. */
    strength: function (turns, cells, core, on) { return on ? model.CORES[core] * turns * cells : 0; },
    /** Strength of a single straight wire carrying the current (it has no turns and no core). */
    wireStrength: function (cells, on) { return on ? model.WIRE_PER_CELL * cells : 0; },
    clips: function (turns, cells, core, on) {
      return Math.min(model.CLIP_MAX, Math.floor(model.strength(turns, cells, core, on) / model.CLIP_UNIT));
    },
    /** Poles of the two ends: reversing the current swaps N and S. */
    poles: function (reversed) { return reversed ? { left: 'N', right: 'S' } : { left: 'S', right: 'N' }; },
    /** How far (degrees) the needle turns away from north: small for a weak field, close to 90 for a very strong one. */
    deflection: function (strength, wire) { return Math.atan(strength / (wire ? model.WIRE_REF : model.EARTH_REF)) * DEG; },
    /** Needle direction in maths degrees (90 = north, 0 = east). Normal battery: the N end turns towards east; reversed: west. */
    needle: function (strength, reversed, wire) {
      var d = model.deflection(strength, wire);
      return 90 - (reversed ? -d : d);
    },
    isMagnetic: function (on) { return !!on; },
    /** Heat gauge in [0, 1]: closed switch heats (faster with more cells), open switch cools. */
    heatStep: function (heat, on, cells, dt) {
      var h = heat + (on ? 0.12 * cells : -0.25) * dt;
      return Math.max(0, Math.min(1, h));
    },
    HOT: 0.6
  };

  function bench(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var W = 720, H = 376, CY = 150, X0 = 250, X1 = 512;
    var st = { shape: 'wire', turns: 20, cells: 1, core: 'iron', on: false, reversed: false, heat: 0 };
    var seenTurns = [], triedNonIron = false, lifted = false, wireOn = false, wireOff = false, flipSeen = false, offSeen = false;

    KL.ui.addStyle('p7-electromagnet', '.em-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:.6rem 1rem;margin-top:.6rem}' +
      '.em-status{margin-top:.5rem;padding:.45rem .8rem;border-radius:12px;background:var(--soft);font-weight:800;font-size:.9rem}' +
      '.em-chips{display:flex;flex-wrap:wrap;gap:.35rem;margin-top:.5rem}.em-chips .wk-value{font-size:.82rem;padding:.2rem .55rem}' +
      '.em-hot{margin-top:.5rem;padding:.45rem .8rem;border-radius:12px;background:#fee2e2;color:#991b1b;font-weight:800;font-size:.9rem}');

    var svg = S.create(W, H, { maxWidth: 720, alt: {
      vi: 'Bàn thử: dây thẳng hoặc ống dây quấn trên lõi, nối với pin và công tắc. Đầu ống dây hút các kẹp giấy; có một la bàn.',
      en: 'Bench: a straight wire or a coil wound on a core, connected to a battery and a switch. The coil tip holds paper clips; a compass is nearby.' } });
    var g = el('g');
    var gauge = el('g');
    svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#f8fafc', rx: 12 }));
    svg.appendChild(g);
    svg.appendChild(gauge);

    var chips = h('div.em-chips', { 'data-role': 'chips' });
    var status = h('div.em-status', { 'data-role': 'status', 'aria-live': 'polite' });
    var msg = h('div.wk-msg', { 'data-role': 'msg', 'aria-live': 'polite' });
    var hot = h('div.em-hot', { 'data-role': 'hot', 'aria-live': 'assertive' });
    hot.style.display = 'none';
    hot.appendChild(bi({ vi: 'Pin đang nóng dần. Con ngắt công tắc ngay nhé, vì ở thí nghiệm thật chỉ được đóng mạch vài giây mỗi lần.', en: 'The cell is heating up. Open the switch now: in a real experiment, close the circuit only for a few seconds at a time.' }));

    function rng(role, min, max, step, val, label, fn) {
      var inp = h('input.wk-range', { type: 'range', min: min, max: max, step: step, value: val, 'data-role': role, 'aria-label': KL.i18n.plain(label) });
      inp.addEventListener('input', function () { fn(parseInt(inp.value, 10)); });
      return { box: h('div.wk-group', null, [bi(label, 'span', 'wk-label'), inp]), input: inp };
    }
    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': String(get()) === String(o.value) ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); render(); } }, bi(o.label)));
        });
      }
      draw();
      return { box: h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]), redraw: draw };
    }

    var turnsCtl = rng('turns', model.TURNS_MIN, model.TURNS_MAX, model.TURNS_STEP, st.turns,
      { vi: 'Số vòng dây', en: 'Number of turns' }, function (v) { st.turns = model.clampTurns(v); turnsCtl.input.value = st.turns; render(); });
    var cellsCtl = rng('cells', model.CELLS_MIN, model.CELLS_MAX, 1, st.cells,
      { vi: 'Số pin nối tiếp', en: 'Cells in series' }, function (v) { st.cells = model.clampCells(v); cellsCtl.input.value = st.cells; render(); });
    var shapeSeg = seg({ vi: 'Phần dẫn điện', en: 'Conductor' }, [
      { value: 'wire', label: { vi: 'Dây thẳng', en: 'Straight wire' } },
      { value: 'coil', label: { vi: 'Ống dây quấn', en: 'Coil' } }
    ], function () { return st.shape; }, function (v) { st.shape = v; }, 'shape');
    var coreSeg = seg({ vi: 'Lõi bên trong ống dây', en: 'Core inside the coil' }, [
      { value: 'iron', label: { vi: 'Sắt non', en: 'Soft iron' } },
      { value: 'wood', label: { vi: 'Gỗ', en: 'Wood' } },
      { value: 'air', label: { vi: 'Không lõi', en: 'No core' } }
    ], function () { return st.core; }, function (v) { st.core = v; }, 'core');
    var switchBtn = h('button.wk-btn', { type: 'button', 'data-role': 'switch', 'aria-pressed': 'false', onclick: function () { st.on = !st.on; render(); } },
      bi({ vi: 'Công tắc: đóng / ngắt', en: 'Switch: close / open' }));
    var flipBtn = h('button.wk-btn', { type: 'button', 'data-role': 'flip', onclick: function () { st.reversed = !st.reversed; render(); } },
      bi({ vi: 'Đổi chiều pin', en: 'Reverse the battery' }));
    var coilControls = h('div.em-grid', null, [turnsCtl.box]);
    var coreBox = coreSeg.box;

    host.appendChild(svg);
    host.appendChild(h('div.wk-controls', null, [shapeSeg.box,
      h('div.wk-group', null, [bi({ vi: 'Dòng điện', en: 'Current' }, 'span', 'wk-label'), h('div.wk-seg', null, [switchBtn, flipBtn])])]));
    host.appendChild(h('div.em-grid', null, [cellsCtl.box]));
    host.appendChild(coilControls);
    host.appendChild(h('div.wk-controls', null, [coreBox]));
    host.appendChild(chips);
    host.appendChild(status);
    host.appendChild(hot);
    host.appendChild(msg);

    function coreName() {
      return { iron: { vi: 'sắt non', en: 'soft iron' }, wood: { vi: 'gỗ', en: 'wood' }, air: { vi: 'không khí', en: 'air' } }[st.core];
    }

    function arrow(x, y, dx, dy) {
      var len = 20, x2 = x + dx * len, y2 = y + dy * len;
      g.appendChild(el('line', { x1: x, y1: y, x2: x2, y2: y2, stroke: C.blue, 'stroke-width': 4 }));
      var px = -dy, py = dx;
      g.appendChild(el('path', { d: 'M' + (x2 + px * 7) + ',' + (y2 + py * 7) + ' L' + (x2 + dx * 11) + ',' + (y2 + dy * 11) + ' L' + (x2 - px * 7) + ',' + (y2 - py * 7) + ' z', fill: C.blue }));
    }

    function strengthNow() {
      return st.shape === 'wire' ? model.wireStrength(st.cells, st.on) : model.strength(st.turns, st.cells, st.core, st.on);
    }

    function draw() {
      S.clear(g);
      var coil = st.shape === 'coil';
      var n = coil ? model.clips(st.turns, st.cells, st.core, st.on) : 0, poles = model.poles(st.reversed);
      var copper = '#b45309', ink = C.ink;

      // battery (cells in series: long line = positive) and switch, wired to the two ends of the conductor
      var bx = 60, by = 268;
      for (var c = 0; c < st.cells; c++) {
        var x = bx + c * 26;
        g.appendChild(el('line', { x1: x, y1: by - 16, x2: x, y2: by + 16, stroke: ink, 'stroke-width': 4 }));
        g.appendChild(el('line', { x1: x + 10, y1: by - 8, x2: x + 10, y2: by + 8, stroke: ink, 'stroke-width': 4 }));
      }
      g.appendChild(S.biText(bx - 12, by - 24, '+', { size: 18, weight: 800, fill: ink }));
      g.appendChild(S.biText(bx + st.cells * 26 - 6, by - 24, '−', { size: 18, weight: 800, fill: ink }));
      g.appendChild(S.biText(bx + st.cells * 13, by + 36, { vi: st.cells + ' pin', en: st.cells + ' cell' + (st.cells > 1 ? 's' : '') }, { size: 14, weight: 800, fill: ink }));
      var sx = 190;
      g.appendChild(el('circle', { cx: sx, cy: by, r: 4, fill: ink }));
      g.appendChild(el('circle', { cx: sx + 34, cy: by, r: 4, fill: ink }));
      g.appendChild(el('line', { x1: sx, y1: by, x2: st.on ? sx + 34 : sx + 30, y2: st.on ? by : by - 22, stroke: st.on ? C.green : C.red, 'stroke-width': 5, 'stroke-linecap': 'round' }));
      g.appendChild(S.biText(sx + 17, by + 36, { vi: st.on ? 'công tắc đóng' : 'công tắc ngắt', en: st.on ? 'switch closed' : 'switch open' }, { size: 14, weight: 800, fill: st.on ? C.green : C.red }));
      var lead = st.on ? ink : C.line;
      var RX = X1 + 40;
      g.appendChild(el('path', { d: 'M' + (bx - 10) + ',' + by + ' L' + (bx - 30) + ',' + by + ' L' + (bx - 30) + ',90 L' + X0 + ',90 L' + X0 + ',' + CY, fill: 'none', stroke: lead, 'stroke-width': 4 }));
      g.appendChild(el('path', { d: 'M' + (bx + st.cells * 26) + ',' + by + ' L' + sx + ',' + by, fill: 'none', stroke: lead, 'stroke-width': 4 }));
      g.appendChild(el('path', { d: 'M' + (sx + 34) + ',' + by + ' L' + RX + ',' + by + ' L' + RX + ',90 L' + X1 + ',90 L' + X1 + ',' + CY, fill: 'none', stroke: lead, 'stroke-width': 4 }));

      // current arrows (conventional current leaves the + end): left lead goes UP, right lead goes DOWN; both flip when the battery is reversed
      if (st.on) {
        var dir = st.reversed ? -1 : 1;
        arrow(bx - 30, 179 + 10 * dir, 0, -dir);
        arrow(RX, 118 - 10 * dir, 0, dir);
        g.appendChild(S.biText(bx + 2, 150, { vi: 'chiều dòng điện', en: 'current direction' }, { size: 13, weight: 800, fill: C.blue, anchor: 'start' }));
      }

      var kx, ky;
      if (coil) {
        // core
        if (st.core === 'iron') {
          g.appendChild(el('rect', { x: X0, y: CY - 13, width: X1 - X0 - 18, height: 26, rx: 6, fill: '#cbd5e1', stroke: '#64748b', 'stroke-width': 2 }));
          g.appendChild(el('path', { d: 'M' + (X1 - 18) + ',' + (CY - 13) + ' L' + X1 + ',' + CY + ' L' + (X1 - 18) + ',' + (CY + 13) + ' z', fill: '#cbd5e1', stroke: '#64748b', 'stroke-width': 2 }));
        } else if (st.core === 'wood') {
          g.appendChild(el('rect', { x: X0, y: CY - 13, width: X1 - X0, height: 26, rx: 6, fill: '#fde68a', stroke: '#a16207', 'stroke-width': 2 }));
        } else {
          g.appendChild(el('rect', { x: X0, y: CY - 13, width: X1 - X0, height: 26, rx: 6, fill: 'none', stroke: C.line, 'stroke-width': 2, 'stroke-dasharray': '7 6' }));
        }
        g.appendChild(S.biText((X0 + X1) / 2, CY + 46, { vi: 'Lõi: ' + coreName().vi, en: 'Core: ' + coreName().en }, { size: 15, weight: 800, fill: '#475569' }));
        // winding: one visible loop per 10 turns
        var loops = st.turns / model.TURNS_STEP, span = X1 - X0 - 24;
        for (var i = 0; i < loops; i++) {
          var cx = X0 + 12 + span * (i + 0.5) / loops;
          g.appendChild(el('ellipse', { cx: cx, cy: CY, rx: 9, ry: 32, fill: 'none', stroke: copper, 'stroke-width': 4 }));
        }
        g.appendChild(S.biText((X0 + X1) / 2, CY - 52, { vi: st.turns + ' vòng dây', en: st.turns + ' turns' }, { size: 16, weight: 800, fill: copper }));
        if (st.on) {
          [1, -1].forEach(function (s) {
            g.appendChild(el('path', { d: 'M' + X0 + ',' + (CY + 20 * s) + ' C' + (X0 - 70) + ',' + (CY + 90 * s) + ' ' + (X1 + 70) + ',' + (CY + 90 * s) + ' ' + X1 + ',' + (CY + 20 * s),
              fill: 'none', stroke: C.teal, 'stroke-width': 2, 'stroke-dasharray': '6 6', 'stroke-opacity': 0.8 }));
          });
          g.appendChild(S.biText(X0 - 22, CY - 26, poles.left, { size: 22, weight: 800, fill: poles.left === 'N' ? C.red : C.blue }));
          g.appendChild(S.biText(X1 + 22, CY - 26, poles.right, { size: 22, weight: 800, fill: poles.right === 'N' ? C.red : C.blue }));
        } else {
          g.appendChild(S.biText((X0 + X1) / 2, CY - 76, { vi: 'Ngắt dòng: hết từ tính, không có cực N / S', en: 'Current off: no magnetism, no N / S poles' }, { size: 15, weight: 800, fill: C.red }));
        }
        // paper clips held by the tip
        for (var k = 0; k < n; k++) {
          var px = 470 + (k % 4) * 16, py = 178 + Math.floor(k / 4) * 26;
          g.appendChild(el('rect', { x: px, y: py, width: 9, height: 20, rx: 4, fill: 'none', stroke: '#475569', 'stroke-width': 2.5 }));
          g.appendChild(el('line', { x1: px + 4.5, y1: py + 4, x2: px + 4.5, y2: py + 16, stroke: '#475569', 'stroke-width': 2 }));
        }
        g.appendChild(S.biText(486, 268, { vi: 'Hút được ' + n + ' kẹp giấy', en: 'Holds ' + n + ' paper clip' + (n === 1 ? '' : 's') }, { size: 15, weight: 800, fill: n ? C.green : C.muted }));
        kx = 640; ky = 150;
      } else {
        // a plain straight wire between the two leads
        g.appendChild(el('line', { x1: X0, y1: CY, x2: X1, y2: CY, stroke: lead, 'stroke-width': 4 }));
        g.appendChild(S.biText((X0 + X1) / 2, CY - 30, { vi: 'Dây thẳng: chưa có vòng dây, chưa có lõi', en: 'Straight wire: no turns, no core' }, { size: 15, weight: 800, fill: '#475569' }));
        kx = RX; ky = 205;
      }

      // compass
      var s = strengthNow();
      var ang = model.needle(s, st.reversed, !coil), defl = Math.round(model.deflection(s, !coil));
      g.appendChild(el('circle', { cx: kx, cy: ky, r: 36, fill: '#fff', stroke: ink, 'stroke-width': 3 }));
      var tip = S.polar(kx, ky, 28, ang), tail = S.polar(kx, ky, 28, ang + 180);
      g.appendChild(el('line', { x1: tail.x, y1: tail.y, x2: kx, y2: ky, stroke: C.muted, 'stroke-width': 5, 'stroke-linecap': 'round' }));
      g.appendChild(el('line', { x1: kx, y1: ky, x2: tip.x, y2: tip.y, stroke: C.red, 'stroke-width': 5, 'stroke-linecap': 'round' }));
      g.appendChild(el('circle', { cx: kx, cy: ky, r: 4, fill: ink }));
      if (!coil) {
        // the wire passes above the compass: draw it again on top, with its arrow
        g.appendChild(el('line', { x1: kx, y1: ky - 44, x2: kx, y2: ky + 44, stroke: lead, 'stroke-width': 4 }));
      }
      var lx = coil ? kx : kx - 46, ly = coil ? ky + 62 : ky - 6, la = coil ? 'middle' : 'end';
      g.appendChild(S.biText(lx, ly, { vi: 'La bàn (đầu đỏ là N)', en: 'Compass (red end is N)' }, { size: 14, weight: 800, fill: ink, anchor: la }));
      g.appendChild(S.biText(kx + 42, ky - 30, { vi: 'Bắc ↑', en: 'North ↑' }, { size: 13, weight: 800, fill: C.muted, anchor: 'start' }));
      g.appendChild(S.biText(lx, coil ? ky + 94 : ly + 40, { vi: 'Lệch ' + defl + '° so với Bắc', en: defl + '° off north' }, { size: 14, weight: 800, fill: defl > 5 ? C.red : C.muted, anchor: la }));
    }

    function drawGauge() {
      S.clear(gauge);
      var x = 60, y = 354, w = 260;
      gauge.appendChild(S.biText(x + w / 2, y - 20, { vi: 'Độ nóng của pin (minh hoạ)', en: 'Cell heat (illustrative)' }, { size: 13, weight: 800, fill: '#475569' }));
      gauge.appendChild(el('rect', { x: x, y: y, width: w, height: 12, rx: 6, fill: '#e2e8f0' }));
      gauge.appendChild(el('rect', { x: x, y: y, width: Math.max(0, w * st.heat), height: 12, rx: 6, fill: st.heat > model.HOT ? C.red : (st.heat > 0.3 ? C.orange : C.green) }));
      hot.style.display = st.heat > model.HOT && st.on ? '' : 'none';
    }

    function render() {
      var coil = st.shape === 'coil';
      var n = coil ? model.clips(st.turns, st.cells, st.core, st.on) : 0, poles = model.poles(st.reversed);
      coilControls.style.display = coil ? '' : 'none';
      coreBox.style.display = coil ? '' : 'none';
      switchBtn.setAttribute('aria-pressed', String(st.on));
      shapeSeg.redraw();
      draw();
      drawGauge();
      KL.ui.clear(chips);
      var chipList = [{ vi: coil ? 'Ống dây quấn' : 'Dây thẳng', en: coil ? 'Coil' : 'Straight wire' },
        { vi: 'Pin: ' + st.cells, en: 'Cells: ' + st.cells }];
      if (coil) chipList.push({ vi: 'Vòng: ' + st.turns, en: 'Turns: ' + st.turns }, { vi: 'Lõi: ' + coreName().vi, en: 'Core: ' + coreName().en }, { vi: 'Kẹp hút được: ' + n, en: 'Clips held: ' + n });
      chipList.push({ vi: 'Dòng: ' + (st.on ? 'có' : 'ngắt'), en: 'Current: ' + (st.on ? 'on' : 'off') });
      chipList.forEach(function (t) { chips.appendChild(bi(t, 'span', 'wk-value')); });
      KL.ui.clear(status);
      status.appendChild(bi(!st.on
        ? (coil
            ? { vi: 'Công tắc ngắt nên dòng điện bằng 0, lõi sắt non mất gần hết từ tính, kẹp giấy rơi xuống và kim la bàn về hướng Bắc.',
                en: 'Switch open: the current is zero, the soft iron loses almost all its magnetism so the clips fall and the compass returns to north.' }
            : { vi: 'Công tắc ngắt nên không có dòng điện, kim la bàn chỉ hướng Bắc. Hãy đóng công tắc rồi nhìn kim.',
                en: 'Switch open: no current, the compass points north. Close the switch and watch the needle.' })
        : (coil
            ? { vi: 'Đầu phải ống dây là cực ' + poles.right + ', đầu trái là cực ' + poles.left + '. Đổi chiều pin thì hai cực đổi chỗ và kim lệch về phía ngược lại.',
                en: 'The right end of the coil is pole ' + poles.right + ', the left end is pole ' + poles.left + '. Reverse the battery and the poles swap and the needle turns the other way.' }
            : { vi: 'Có dòng điện trong dây thẳng nên kim la bàn lệch khỏi hướng Bắc. Đổi chiều pin thì kim lệch về phía ngược lại.',
                en: 'A current in a straight wire: the compass needle turns away from north. Reverse the battery and it turns the other way.' })));
      KL.ui.clear(msg);
      msg.style.display = 'none';
      if (coil && st.core !== 'iron' && st.on) {
        msg.style.display = '';
        msg.appendChild(bi({ vi: 'Lõi gỗ hoặc không khí không làm từ trường mạnh lên rõ rệt: cùng số vòng và số pin mà hút rất ít kẹp, kim lệch ít.',
          en: 'A wood core or no core does not strengthen the field noticeably: with the same turns and cells it holds very few clips and the needle turns little.' }));
      }

      // tasks
      if (st.shape === 'wire') { if (st.on) wireOn = true; else if (wireOn) wireOff = true; if (wireOn && wireOff) ctx.done('oersted'); }
      if (coil && st.on && st.core === 'iron') {
        if (seenTurns.indexOf(st.turns) < 0) seenTurns.push(st.turns);
        if (seenTurns.length >= 3) ctx.done('turns');
        if (st.cells === model.CELLS_MAX) ctx.done('cells');
        if (triedNonIron) ctx.done('core');
        if (n > 0) lifted = true;
      }
      if (coil && st.on && st.core !== 'iron') triedNonIron = true;
      if (coil && st.on && st.reversed) flipSeen = true;
      if (coil && !st.on && lifted) offSeen = true;
      if (flipSeen && offSeen) ctx.done('current');
    }

    var stop = S.animate(host, function (dt) {
      var next = model.heatStep(st.heat, st.on, st.cells, dt);
      if (Math.abs(next - st.heat) > 1e-4) { st.heat = next; drawGauge(); }
    });
    render();
    return { destroy: function () { stop(); } };
  }
  bench.model = model;

  KL.registerWidget('p7-electromagnet/bench', bench);
})(typeof window !== 'undefined' ? window : globalThis);
