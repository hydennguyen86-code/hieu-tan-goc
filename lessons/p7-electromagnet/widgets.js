/* [Qoder] p7-electromagnet widgets: build a simple electromagnet (KHTN 7, Bai 20).
 *
 * "p7-electromagnet/bench": a coil wound on a core, a battery of 1..3 cells in series and a switch.
 * The child changes ONE thing at a time (turns, cells, core, current direction, switch) and watches
 * how many paper clips the tip holds and which way the compass needle points.
 *
 * Model conventions (stated in the lesson, not laws of nature):
 *   - same wire, so resistance is treated as constant: cells in series raise the current;
 *   - "strength" = coreFactor x turns x cells, an arbitrary unit used only to compare setups;
 *   - clips held = floor(strength / 20), capped at 12;
 *   - soft iron keeps almost no magnetism once the current is off, so clips = 0 when the switch is open;
 *   - wood and air are both non-magnetic, so they share the same small factor.
 * The pure model is exposed as KL.widgets['p7-electromagnet/bench'].model for unit tests.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var model = {
    TURNS_MIN: 20, TURNS_MAX: 80, TURNS_STEP: 10,
    CELLS_MIN: 1, CELLS_MAX: 3,
    CORES: { iron: 1, wood: 0.1, air: 0.1 },
    CLIP_UNIT: 20, CLIP_MAX: 12,
    clampTurns: function (n) {
      var s = Math.round(n / model.TURNS_STEP) * model.TURNS_STEP;
      return Math.max(model.TURNS_MIN, Math.min(model.TURNS_MAX, s));
    },
    clampCells: function (n) { return Math.max(model.CELLS_MIN, Math.min(model.CELLS_MAX, Math.round(n))); },
    /** Convention strength of the electromagnet; 0 as soon as the current is off. */
    strength: function (turns, cells, core, on) { return on ? model.CORES[core] * turns * cells : 0; },
    clips: function (turns, cells, core, on) {
      return Math.min(model.CLIP_MAX, Math.floor(model.strength(turns, cells, core, on) / model.CLIP_UNIT));
    },
    /** Poles of the two ends: reversing the current swaps N and S. */
    poles: function (reversed) { return reversed ? { left: 'N', right: 'S' } : { left: 'S', right: 'N' }; },
    /** Compass placed to the right of the coil: 0 = needle N points right, 180 = left, 90 = geographic north (current off). */
    needle: function (reversed, on) { return on ? (reversed ? 180 : 0) : 90; },
    isMagnetic: function (on) { return !!on; }
  };

  function bench(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var W = 720, H = 330, CY = 150, X0 = 250, X1 = 512;
    var st = { turns: 20, cells: 1, core: 'iron', on: true, reversed: false };
    var seenTurns = [], triedNonIron = false, lifted = false;

    KL.ui.addStyle('p7-electromagnet', '.em-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:.6rem 1rem;margin-top:.6rem}' +
      '.em-status{margin-top:.5rem;padding:.45rem .8rem;border-radius:12px;background:var(--soft);font-weight:800;font-size:.9rem}' +
      '.em-chips{display:flex;flex-wrap:wrap;gap:.35rem;margin-top:.5rem}.em-chips .wk-value{font-size:.82rem;padding:.2rem .55rem}');

    var svg = S.create(W, H, { maxWidth: 720, alt: {
      vi: 'Bench: ống dây quấn trên lõi, nối với pin và công tắc. Đầu ống dây hút các kẹp giấy; bên phải có la bàn.',
      en: 'Bench: a coil wound on a core, connected to a battery and a switch. The coil tip holds paper clips; a compass sits on the right.' } });
    var g = el('g');
    svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#f8fafc', rx: 12 }));
    svg.appendChild(g);

    var chips = h('div.em-chips', { 'data-role': 'chips' });
    var status = h('div.em-status', { 'data-role': 'status', 'aria-live': 'polite' });
    var msg = h('div.wk-msg', { 'data-role': 'msg', 'aria-live': 'polite' });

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
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }

    var turnsCtl = rng('turns', model.TURNS_MIN, model.TURNS_MAX, model.TURNS_STEP, st.turns,
      { vi: 'Số vòng dây', en: 'Number of turns' }, function (v) { st.turns = model.clampTurns(v); turnsCtl.input.value = st.turns; render(); });
    var cellsCtl = rng('cells', model.CELLS_MIN, model.CELLS_MAX, 1, st.cells,
      { vi: 'Số pin nối tiếp', en: 'Cells in series' }, function (v) { st.cells = model.clampCells(v); cellsCtl.input.value = st.cells; render(); });
    var coreSeg = seg({ vi: 'Lõi bên trong ống dây', en: 'Core inside the coil' }, [
      { value: 'iron', label: { vi: 'Sắt non', en: 'Soft iron' } },
      { value: 'wood', label: { vi: 'Gỗ', en: 'Wood' } },
      { value: 'air', label: { vi: 'Không lõi', en: 'No core' } }
    ], function () { return st.core; }, function (v) { st.core = v; }, 'core');
    var switchBtn = h('button.wk-btn', { type: 'button', 'data-role': 'switch', onclick: function () { st.on = !st.on; render(); } },
      bi({ vi: 'Công tắc: đóng / ngắt', en: 'Switch: close / open' }));
    var flipBtn = h('button.wk-btn', { type: 'button', 'data-role': 'flip', onclick: function () { st.reversed = !st.reversed; render(); } },
      bi({ vi: 'Đổi chiều pin', en: 'Reverse the battery' }));

    host.appendChild(svg);
    host.appendChild(h('div.em-grid', null, [turnsCtl.box, cellsCtl.box]));
    host.appendChild(h('div.wk-controls', null, [coreSeg,
      h('div.wk-group', null, [bi({ vi: 'Dòng điện', en: 'Current' }, 'span', 'wk-label'), h('div.wk-seg', null, [switchBtn, flipBtn])])]));
    host.appendChild(chips);
    host.appendChild(status);
    host.appendChild(msg);

    function coreName() {
      return { iron: { vi: 'sắt non', en: 'soft iron' }, wood: { vi: 'gỗ', en: 'wood' }, air: { vi: 'không khí', en: 'air' } }[st.core];
    }

    function draw() {
      S.clear(g);
      var n = model.clips(st.turns, st.cells, st.core, st.on), poles = model.poles(st.reversed);
      var copper = '#b45309', ink = C.ink;

      // battery (cells in series) and switch, wired to the two ends of the coil
      var bx = 60, by = 268;
      for (var c = 0; c < st.cells; c++) {
        var x = bx + c * 26;
        g.appendChild(el('line', { x1: x, y1: by - 16, x2: x, y2: by + 16, stroke: ink, 'stroke-width': 4 }));
        g.appendChild(el('line', { x1: x + 10, y1: by - 8, x2: x + 10, y2: by + 8, stroke: ink, 'stroke-width': 4 }));
      }
      g.appendChild(S.biText(bx + st.cells * 13, by + 36, { vi: st.cells + ' pin', en: st.cells + ' cell' + (st.cells > 1 ? 's' : '') }, { size: 14, weight: 800, fill: ink }));
      var sx = 190;
      g.appendChild(el('circle', { cx: sx, cy: by, r: 4, fill: ink }));
      g.appendChild(el('circle', { cx: sx + 34, cy: by, r: 4, fill: ink }));
      g.appendChild(el('line', { x1: sx, y1: by, x2: st.on ? sx + 34 : sx + 30, y2: st.on ? by : by - 22, stroke: st.on ? C.green : C.red, 'stroke-width': 5, 'stroke-linecap': 'round' }));
      g.appendChild(S.biText(sx + 17, by + 36, { vi: st.on ? 'công tắc đóng' : 'công tắc ngắt', en: st.on ? 'switch closed' : 'switch open' }, { size: 14, weight: 800, fill: st.on ? C.green : C.red }));
      var lead = st.on ? ink : C.line;
      g.appendChild(el('path', { d: 'M' + (bx - 10) + ',' + by + ' L' + (bx - 30) + ',' + by + ' L' + (bx - 30) + ',90 L' + X0 + ',90 L' + X0 + ',' + CY, fill: 'none', stroke: lead, 'stroke-width': 4 }));
      g.appendChild(el('path', { d: 'M' + (bx + st.cells * 26) + ',' + by + ' L' + sx + ',' + by, fill: 'none', stroke: lead, 'stroke-width': 4 }));
      g.appendChild(el('path', { d: 'M' + (sx + 34) + ',' + by + ' L' + (X1 + 40) + ',' + by + ' L' + (X1 + 40) + ',90 L' + X1 + ',90 L' + X1 + ',' + CY, fill: 'none', stroke: lead, 'stroke-width': 4 }));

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

      // current direction arrows on the two leads (they swap when the battery is reversed)
      if (st.on) {
        var dir = st.reversed ? -1 : 1;
        [[X0 - 60, 90, dir], [X1 + 40, 130, -dir]].forEach(function (a) {
          var tipX = a[0] + 16 * a[2];
          g.appendChild(el('line', { x1: a[0], y1: a[1], x2: tipX, y2: a[1], stroke: C.blue, 'stroke-width': 4 }));
          g.appendChild(el('path', { d: 'M' + tipX + ',' + (a[1] - 6) + ' L' + (tipX + 9 * a[2]) + ',' + a[1] + ' L' + tipX + ',' + (a[1] + 6) + ' z', fill: C.blue }));
        });
        g.appendChild(S.biText(360, 60, { vi: 'chiều dòng điện trong dây', en: 'direction of the current in the wire' }, { size: 14, weight: 800, fill: C.blue }));
        // field lines outside the coil
        [1, -1].forEach(function (s) {
          g.appendChild(el('path', { d: 'M' + X0 + ',' + (CY + 20 * s) + ' C' + (X0 - 70) + ',' + (CY + 90 * s) + ' ' + (X1 + 70) + ',' + (CY + 90 * s) + ' ' + X1 + ',' + (CY + 20 * s),
            fill: 'none', stroke: C.teal, 'stroke-width': 2, 'stroke-dasharray': '6 6', 'stroke-opacity': 0.8 }));
        });
        g.appendChild(S.biText(X0 - 22, CY - 26, poles.left, { size: 22, weight: 800, fill: C.red }));
        g.appendChild(S.biText(X1 + 22, CY - 26, poles.right, { size: 22, weight: 800, fill: C.blue }));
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

      // compass to the right of the coil
      var kx = 640, ky = 150, ang = model.needle(st.reversed, st.on);
      g.appendChild(el('circle', { cx: kx, cy: ky, r: 36, fill: '#fff', stroke: ink, 'stroke-width': 3 }));
      var tip = S.polar(kx, ky, 28, ang), tail = S.polar(kx, ky, 28, ang + 180);
      g.appendChild(el('line', { x1: tail.x, y1: tail.y, x2: kx, y2: ky, stroke: C.muted, 'stroke-width': 5, 'stroke-linecap': 'round' }));
      g.appendChild(el('line', { x1: kx, y1: ky, x2: tip.x, y2: tip.y, stroke: C.red, 'stroke-width': 5, 'stroke-linecap': 'round' }));
      g.appendChild(el('circle', { cx: kx, cy: ky, r: 4, fill: ink }));
      g.appendChild(S.biText(kx, ky + 58, { vi: 'La bàn (đầu đỏ là N)', en: 'Compass (red end is N)' }, { size: 14, weight: 800, fill: ink }));
      g.appendChild(S.biText(kx, ky - 48, { vi: 'Bắc', en: 'North' }, { size: 13, weight: 800, fill: C.muted }));
    }

    function render() {
      var n = model.clips(st.turns, st.cells, st.core, st.on), poles = model.poles(st.reversed);
      draw();
      KL.ui.clear(chips);
      [{ vi: 'Vòng: ' + st.turns, en: 'Turns: ' + st.turns },
       { vi: 'Pin: ' + st.cells, en: 'Cells: ' + st.cells },
       { vi: 'Lõi: ' + coreName().vi, en: 'Core: ' + coreName().en },
       { vi: 'Dòng: ' + (st.on ? 'có' : 'ngắt'), en: 'Current: ' + (st.on ? 'on' : 'off') },
       { vi: 'Kẹp hút được: ' + n, en: 'Clips held: ' + n }].forEach(function (t) { chips.appendChild(bi(t, 'span', 'wk-value')); });
      KL.ui.clear(status);
      status.appendChild(bi(st.on
        ? { vi: 'Đầu phải ống dây là cực ' + poles.right + ', đầu trái là cực ' + poles.left + '. Đổi chiều pin thì hai cực đổi chỗ.',
            en: 'The right end of the coil is pole ' + poles.right + ', the left end is pole ' + poles.left + '. Reverse the battery and the poles swap.' }
        : { vi: 'Công tắc ngắt: dòng điện bằng 0, lõi sắt non mất gần hết từ tính nên kẹp giấy rơi xuống.',
            en: 'Switch open: the current is zero, the soft iron loses almost all its magnetism and the clips fall off.' }));
      KL.ui.clear(msg);
      if (st.core !== 'iron' && st.on) {
        msg.appendChild(bi({ vi: 'Lõi gỗ hoặc không khí không làm từ trường mạnh lên rõ rệt: cùng số vòng và số pin mà hút được rất ít kẹp.',
          en: 'A wood core or no core does not strengthen the field noticeably: with the same turns and cells it holds very few clips.' }));
      }

      if (st.on && st.core === 'iron') {
        if (seenTurns.indexOf(st.turns) < 0) seenTurns.push(st.turns);
        if (seenTurns.length >= 3) ctx.done('turns');
        if (st.cells === model.CELLS_MAX) ctx.done('cells');
        if (triedNonIron) ctx.done('core');
        if (n > 0) lifted = true;
      }
      if (st.on && st.core !== 'iron') triedNonIron = true;
      if (st.on && st.reversed) ctx.done('flip');
      if (!st.on && lifted) ctx.done('off');
    }

    render();
    return { destroy: function () {} };
  }
  bench.model = model;

  KL.registerWidget('p7-electromagnet/bench', bench);
})(typeof window !== 'undefined' ? window : globalThis);