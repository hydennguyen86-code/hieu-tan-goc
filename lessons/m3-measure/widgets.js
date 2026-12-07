/* [new-n3] m3-measure widgets: "kitchen-lab" = four small benches in one widget.
 *  1) ruler: read a length in mm (with a magnifier), with or without mm marks, start at 0 or at 1 cm
 *  2) balance: pan balance with 100 g / 200 g / 500 g weights
 *  3) jug: measuring jug 0-500 ml
 *  4) thermo: read a thermometer (reading only; boiling water is never "measured" by the child)
 * Pure model: KL.widgets['m3-measure/kitchen-lab'].model. All sizes and masses are illustrative.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var model = {
    units: {
      MM_PER_CM: 10, G_PER_KG: 1000, ML_PER_L: 1000,
      cmToMm: function (cm) { return cm * 10; },
      mmToCm: function (mm) { return { cm: Math.floor(mm / 10), mm: mm % 10 }; },
      kgToG: function (kg) { return kg * 1000; },
      lToMl: function (l) { return l * 1000; }
    },
    ruler: {
      LENGTH_MM: 180,
      objects: { rice: { mm: 7 }, eraser: { mm: 42 }, pencil: { mm: 155 } },
      /** The mark where the right end of the object touches the ruler. */
      endMark: function (start, len) { return start + len; },
      /** Length that a child should report: right mark minus left mark. */
      lengthFrom: function (startMark, endMark) { return endMark - startMark; },
      /** Whole centimetres that a ruler with only cm marks can honestly say ("more than N cm"). */
      cmOnly: function (len) { return Math.floor(len / 10); },
      /** Judge the child's answer in mm. kind: ok | endmark (read the right mark and forgot to subtract) | off */
      check: function (len, start, answer) {
        if (answer === len) return { ok: true, kind: 'ok' };
        if (start > 0 && answer === start + len) return { ok: false, kind: 'endmark' };
        return { ok: false, kind: 'off' };
      },
      /** Window (in mm) of the magnifier: 20 mm wide, containing the right end. */
      window: function (end, total) { var ws = Math.max(0, Math.min(10 * Math.floor(end / 10) - 10, total - 20)); return { from: ws, to: ws + 20 }; }
    },
    balance: {
      WEIGHTS: [100, 200, 500], MAX_WEIGHTS: 6, MAX_TILT: 15,
      items: { sugar: { g: 700 }, salt: { g: 300 }, iron: { g: 800 }, pillow: { g: 300 }, pomelo: { g: 1000 } },
      sum: function (list) { return list.reduce(function (a, b) { return a + b; }, 0); },
      /** Beam angle in degrees, positive = the item (left pan) is heavier and sinks. */
      tilt: function (mass, sum) { var t = (mass - sum) / 100 * 5, m = model.balance.MAX_TILT; return Math.max(-m, Math.min(m, t)); },
      balanced: function (mass, list) { return model.balance.sum(list) === mass; },
      /** Fewest weights (from 100/200/500, unlimited) that add up to mass, or null. */
      fewest: function (mass) {
        var best = [], i, w = model.balance.WEIGHTS;
        best[0] = 0;
        for (i = 1; i <= mass; i++) {
          best[i] = Infinity;
          w.forEach(function (x) { if (i >= x && best[i - x] + 1 < best[i]) best[i] = best[i - x] + 1; });
        }
        return best[mass] === Infinity ? null : best[mass];
      },
      kgText: function (g) { return g >= 1000 && g % 1000 === 0 ? (g / 1000) + ' kg' : null; }
    },
    jug: {
      MAX: 500, STEP: 10,
      clamp: function (v) { return Math.max(0, Math.min(model.jug.MAX, Math.round(v / 10) * 10)); },
      pour: function (level, d) { return model.jug.clamp(level + d); },
      /** "between 200 ml and 250 ml" style reading for levels that are not on a long mark. */
      between: function (level) { var lo = Math.floor(level / 50) * 50; return level % 50 === 0 ? null : [lo, lo + 50]; }
    },
    thermo: {
      MIN: -10, MAX: 50,
      scenarios: [
        { id: 'ice', t: 0, vi: 'Nước đá đang tan', en: 'Melting ice water' },
        { id: 'room', t: 30, vi: 'Trong lớp học', en: 'Inside a classroom' },
        { id: 'body', t: 37, vi: 'Thân nhiệt bình thường', en: 'Normal body temperature' },
        { id: 'fever', t: 39, vi: 'Bé bị sốt', en: 'A child with a fever' }
      ],
      /** Three different answers: the true one and two typical misreads (nearest labelled ten, one tick off). */
      options: function (v) {
        var set = [v], cand = [10 * Math.round(v / 10), v + 1, v - 1, v + 10, v + 2], i;
        for (i = 0; i < cand.length && set.length < 3; i++) if (set.indexOf(cand[i]) < 0 && cand[i] >= model.thermo.MIN) set.push(cand[i]);
        var r = ((v % 3) + 3) % 3;
        return set.slice(r).concat(set.slice(0, r));
      }
    }
  };

  function kitchenLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    KL.ui.addStyle('m3-measure',
      '.ms-lab .wk-seg button{min-height:46px}.ms-pane[hidden]{display:none}.ms-row{display:flex;flex-wrap:wrap;gap:.5rem .8rem;margin-top:.6rem;align-items:center}' +
      '.ms-row button{min-height:46px;min-width:46px}.ms-ans{font-weight:800;font-size:1.1rem;min-width:7.5rem;text-align:center}.ms-note{margin:.3rem 0 0;font-size:.9rem}');
    var wrap = h('div.ms-lab');
    host.appendChild(wrap);
    var panes = {}, tabs = {};
    var tabBox = h('div.wk-seg', { role: 'group', 'data-role': 'tabs' });
    var TAB_DEFS = [
      { id: 'ruler', vi: 'Thước', en: 'Ruler' }, { id: 'balance', vi: 'Cân đĩa', en: 'Balance' },
      { id: 'jug', vi: 'Ca đong', en: 'Jug' }, { id: 'thermo', vi: 'Nhiệt kế', en: 'Thermometer' }
    ];
    function showTab(id) {
      TAB_DEFS.forEach(function (t) { panes[t.id].hidden = t.id !== id; tabs[t.id].setAttribute('aria-pressed', t.id === id ? 'true' : 'false'); });
    }
    TAB_DEFS.forEach(function (t) {
      tabs[t.id] = h('button', { type: 'button', 'data-role': 'tab-' + t.id, 'aria-pressed': 'false', onclick: function () { showTab(t.id); } }, bi({ vi: t.vi, en: t.en }));
      tabBox.appendChild(tabs[t.id]);
      panes[t.id] = h('div.ms-pane', { 'data-role': 'pane-' + t.id });
    });
    wrap.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Phòng thí nghiệm bếp', en: 'Kitchen lab' }, 'span', 'wk-label'), tabBox])]));
    TAB_DEFS.forEach(function (t) { wrap.appendChild(panes[t.id]); });

    function btn(role, label, fn, pressed) {
      var b = h('button.wk-btn', { type: 'button', 'data-role': role, onclick: fn }, typeof label === 'string' ? label : bi(label));
      if (pressed !== undefined) b.setAttribute('aria-pressed', pressed ? 'true' : 'false');
      return b;
    }
    function seg(role, options, get, set) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'data-value': String(o.value), 'data-role': role + '-' + o.value, 'aria-pressed': get() === o.value ? 'true' : 'false',
            onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      return box;
    }
    function line(svg, x1, y1, x2, y2, col, w, extra) { return svg.appendChild(el('line', Object.assign({ x1: x1, y1: y1, x2: x2, y2: y2, stroke: col, 'stroke-width': w }, extra || {}))); }
    function btxt(svg, x, y, vi, en, size, fill, anchor, weight) { return svg.appendChild(S.biText(x, y, { vi: vi, en: en }, { size: size, fill: fill, anchor: anchor || 'middle', weight: weight || 700 })); }
    function txt(svg, x, y, s, size, fill, anchor, weight) { return svg.appendChild(el('text', { x: x, y: y, 'font-size': size, fill: fill, 'text-anchor': anchor || 'middle', 'font-weight': weight || 700, text: s })); }

    /* ---------------- 1) RULER ---------------- */
    (function () {
      var pane = panes.ruler, st = { obj: 'eraser', start: 0, fine: true, ans: 0, solved: {} };
      var PX = 3.2, X0 = 32, RY = 104;
      var svg = S.create(640, 404, { alt: { vi: 'Thước kẻ có vạch cm và mm, vật cần đo và kính lúp', en: 'A ruler with cm and mm marks, an object to measure and a magnifier' } });
      var dyn = el('g'); svg.appendChild(dyn);
      var out = h('div.wk-readout', { 'data-role': 'ruler-readout' });
      var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'ruler-msg' });
      var ansBox = h('span.ms-ans', { 'data-role': 'ans' });
      var objSeg = seg('obj', [
        { value: 'rice', label: { vi: 'Hạt gạo', en: 'Rice grain' } }, { value: 'eraser', label: { vi: 'Cục tẩy', en: 'Eraser' } }, { value: 'pencil', label: { vi: 'Bút chì', en: 'Pencil' } }
      ], function () { return st.obj; }, function (v) { st.obj = v; st.ans = 0; setMsg(null); render(); });
      var fineSeg = seg('fine', [
        { value: 'mm', label: { vi: 'Thước có vạch mm', en: 'Ruler with mm marks' } }, { value: 'cm', label: { vi: 'Thước chỉ có vạch cm', en: 'Ruler with cm marks only' } }
      ], function () { return st.fine ? 'mm' : 'cm'; }, function (v) { st.fine = v === 'mm'; setMsg(null); render(); });
      var startSeg = seg('start', [
        { value: 0, label: { vi: 'Đầu vật ở vạch 0', en: 'Object starts at 0' } }, { value: 10, label: { vi: 'Đầu vật ở vạch 1 cm', en: 'Object starts at 1 cm' } }
      ], function () { return st.start; }, function (v) { st.start = v; setMsg(null); render(); });
      function step(d) { st.ans = Math.max(0, Math.min(model.ruler.LENGTH_MM, st.ans + d)); render(); }
      pane.appendChild(h('div.wk-controls', null, [
        h('div.wk-group', null, [bi({ vi: 'Đo vật nào?', en: 'What to measure?' }, 'span', 'wk-label'), objSeg]),
        h('div.wk-group', null, [bi({ vi: 'Loại thước', en: 'Ruler type' }, 'span', 'wk-label'), fineSeg]),
        h('div.wk-group', null, [bi({ vi: 'Đặt vật', en: 'Place the object' }, 'span', 'wk-label'), startSeg])
      ]));
      pane.appendChild(svg);
      pane.appendChild(h('div.ms-row', null, [
        bi({ vi: 'Con đọc được:', en: 'Your reading:' }, 'span', 'wk-label'),
        btn('ans-m10', '−10', function () { step(-10); }), btn('ans-m1', '−1', function () { step(-1); }), ansBox,
        btn('ans-p1', '+1', function () { step(1); }), btn('ans-p10', '+10', function () { step(10); }),
        btn('ruler-check', { vi: 'Kiểm tra', en: 'Check' }, function () { check(); })
      ]));
      pane.appendChild(out); pane.appendChild(msg);
      function setMsg(m) { KL.ui.clear(msg); if (m) msg.appendChild(bi(m)); }
      function tickFlags(mm) { return { cm: mm % 10 === 0, half: mm % 10 === 5, mm: true }; }
      function drawRuler(y, x0, px, from, to, labelEvery, big) {
        var mm, f, len, labelled;
        dyn.appendChild(el('rect', { x: x0 - 4, y: y, width: (to - from) * px + 8, height: big ? 74 : 64, rx: 6, fill: '#fde68a', stroke: '#b45309', 'stroke-width': 3 }));
        for (mm = from; mm <= to; mm++) {
          f = tickFlags(mm);
          if (!st.fine && !f.cm) continue;
          len = f.cm ? (big ? 34 : 26) : (f.half ? (big ? 24 : 18) : (big ? 16 : 11));
          line(dyn, x0 + (mm - from) * px, y, x0 + (mm - from) * px, y + len, '#78350f', f.cm ? 2.5 : 1.6);
          if (f.cm && (mm / 10) % labelEvery === 0) txt(dyn, x0 + (mm - from) * px, y + len + 30, String(mm / 10), 30, '#78350f', 'middle', 800);
        }
        // big labels (30) need room: 'cm' sits under the magnifier ruler, above the right end of the long ruler
        if (big) txt(dyn, x0 + (to - from) * px + 4, y + 104, 'cm', 30, '#78350f', 'end', 800);
        else txt(dyn, x0 + (to - from) * px + 4, y - 8, 'cm', 30, '#78350f', 'end', 800);
      }
      function drawObject(x0, px, from, startMm, len, y, hgt) {
        var xl = Math.max(x0, x0 + (startMm - from) * px), xr = x0 + (startMm + len - from) * px, fill = st.obj === 'eraser' ? '#fb7185' : st.obj === 'rice' ? '#fef3c7' : '#facc15';
        dyn.appendChild(el('rect', { x: xl, y: y, width: Math.max(2, xr - xl), height: hgt, rx: st.obj === 'rice' ? hgt / 2 : 4, fill: fill, stroke: '#7f1d1d', 'stroke-width': 3 }));
        return { xl: xl, xr: xr };
      }
      function render() {
        S.clear(dyn);
        var len = model.ruler.objects[st.obj].mm, end = model.ruler.endMark(st.start, len), total = model.ruler.LENGTH_MM;
        drawRuler(RY, X0, PX, 0, total, 2, false);   // a label every 2 cm: size-30 numbers do not fit at every cm
        var p = drawObject(X0, PX, 0, st.start, len, RY - 36, 34);
        line(dyn, p.xl, RY - 36, p.xl, RY + 40, '#1d4ed8', 2, { 'stroke-dasharray': '4 4' });
        line(dyn, p.xr, RY - 36, p.xr, RY + 40, '#dc2626', 2, { 'stroke-dasharray': '4 4' });
        if (st.start > 0) btxt(dyn, p.xl, RY - 76, 'bắt đầu: 1 cm', 'starts at 1 cm', 30, '#1d4ed8', 'start', 800);
        // magnifier of the right end
        var w = model.ruler.window(end, total), MPX = 28, MX = 44, MY = 292;
        btxt(dyn, 320, MY - 82, st.fine ? 'Kính lúp: nhìn gần đầu bên phải' : 'Kính lúp: thước chỉ có vạch cm', st.fine ? 'Magnifier: the right end, close up' : 'Magnifier: a ruler with cm marks only', 30, C.muted, 'middle', 700);
        // shift ruler vertically for the magnifier drawing: draw with its own origin
        drawRuler(MY, MX, MPX, w.from, w.to, 1, true);
        var q = drawObject(MX, MPX, w.from, st.start, len, MY - 40, 34);
        line(dyn, q.xr, MY - 40, q.xr, MY + 50, '#dc2626', 3, { 'stroke-dasharray': '5 4' });
        ansBox.textContent = st.ans + ' mm';
        var cm = model.units.mmToCm(st.ans);
        KL.ui.clear(out);
        out.appendChild(bi({ vi: st.ans + ' mm = ' + cm.cm + ' cm ' + cm.mm + ' mm', en: st.ans + ' mm = ' + cm.cm + ' cm ' + cm.mm + ' mm' }, 'span', 'wk-value'));
        out.appendChild(bi({ vi: '1 cm = 10 mm', en: '1 cm = 10 mm' }, 'span', 'wk-value'));
      }
      function check() {
        var len = model.ruler.objects[st.obj].mm;
        if (!st.fine) {
          var c = model.ruler.cmOnly(len);
          setMsg({ vi: c === 0 ? 'Thước chỉ có cm nên con chỉ nói được “chưa tới 1 cm”. Hãy bật thước có vạch mm để đo.' : 'Thước chỉ có cm nên con chỉ nói được “hơn ' + c + ' cm, chưa tới ' + (c + 1) + ' cm”. Hãy bật thước có vạch mm để đo.',
                   en: c === 0 ? 'A cm-only ruler can only say “less than 1 cm”. Switch on the mm marks to measure.' : 'A cm-only ruler can only say “more than ' + c + ' cm, less than ' + (c + 1) + ' cm”. Switch on the mm marks to measure.' });
          return;
        }
        var r = model.ruler.check(len, st.start, st.ans);
        if (r.ok) {
          var cm = model.units.mmToCm(len);
          setMsg({ vi: 'Đúng! ' + len + ' mm' + (cm.cm ? ' = ' + cm.cm + ' cm ' + cm.mm + ' mm' : '') + '. Thử đặt vật ở vạch 1 cm rồi đo lại.', en: 'Yes! ' + len + ' mm' + (cm.cm ? ' = ' + cm.cm + ' cm ' + cm.mm + ' mm' : '') + '. Try placing the object at 1 cm and measure again.' });
          st.solved[st.obj] = true;
          if (st.obj === 'eraser') ctx.done('eraser');
        } else if (r.kind === 'endmark') {
          setMsg({ vi: 'Con đã đọc vạch ở đầu bên phải. Nhưng đầu bên trái nằm ở vạch 1 cm, tức là 10 mm. Con lấy vạch bên phải trừ vạch bên trái.', en: 'You read the mark at the right end. But the left end sits at 1 cm = 10 mm. Take the right mark minus the left mark.' });
        } else {
          setMsg({ vi: 'Chưa đúng. Nhìn kính lúp xem, đầu phải qua mấy cm và thêm mấy vạch mm?', en: 'Not yet. Look in the magnifier: how many whole cm, and how many extra mm ticks?' });
        }
      }
      render();
      setMsg({ vi: 'Nhìn kính lúp, đếm số cm rồi số vạch mm. Chọn số mm rồi bấm “Kiểm tra”.', en: 'Look in the magnifier: count the cm, then the mm marks. Set the mm number and press “Check”.' });
    })();

    /* ---------------- 2) BALANCE ---------------- */
    (function () {
      var pane = panes.balance, B = model.balance, st = { item: 'sugar', list: [], changed: false };
      var svg = S.create(640, 420, { alt: { vi: 'Cân đĩa: vật ở đĩa trái, quả cân ở đĩa phải', en: 'A pan balance: the object on the left pan, weights on the right pan' } });
      var dyn = el('g'); svg.appendChild(dyn);
      var out = h('div.wk-readout', { 'data-role': 'balance-readout' });
      var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'balance-msg' });
      var NAMES = {
        sugar: { vi: 'Gói đường', en: 'Bag of sugar' }, salt: { vi: 'Túi muối', en: 'Bag of salt' }, iron: { vi: 'Cục sắt nhỏ', en: 'Small iron block' },
        pillow: { vi: 'Gối bông to', en: 'Big pillow' }, pomelo: { vi: 'Quả bưởi', en: 'Pomelo' }
      };
      var itemSeg = seg('item', Object.keys(B.items).map(function (k) { return { value: k, label: NAMES[k] }; }), function () { return st.item; }, function (v) { st.item = v; st.list = []; render(); });
      pane.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Đặt lên đĩa trái', en: 'Put on the left pan' }, 'span', 'wk-label'), itemSeg])]));
      pane.appendChild(svg);
      var row = h('div.ms-row');
      B.WEIGHTS.forEach(function (w) { row.appendChild(btn('weight-' + w, '+ ' + w + ' g', function () { if (st.list.length < B.MAX_WEIGHTS) { st.list.push(w); st.changed = true; render(); } })); });
      row.appendChild(btn('weight-undo', { vi: 'Bỏ quả cân cuối', en: 'Remove last weight' }, function () { st.list.pop(); render(); }));
      row.appendChild(btn('weight-clear', { vi: 'Bỏ hết', en: 'Clear' }, function () { st.list = []; render(); }));
      pane.appendChild(row);
      pane.appendChild(out); pane.appendChild(msg);
      function drawItem(kind, cx, base) {
        if (kind === 'sugar') { dyn.appendChild(el('rect', { x: cx - 34, y: base - 62, width: 68, height: 62, rx: 8, fill: '#ffffff', stroke: '#475569', 'stroke-width': 3 })); txt(dyn, cx, base - 20, '?', 30, '#475569', 'middle', 800); }
        else if (kind === 'salt') { dyn.appendChild(el('rect', { x: cx - 26, y: base - 48, width: 52, height: 48, rx: 8, fill: '#e0f2fe', stroke: '#0369a1', 'stroke-width': 3 })); txt(dyn, cx, base - 14, '?', 30, '#0369a1', 'middle', 800); }
        else if (kind === 'iron') { dyn.appendChild(el('rect', { x: cx - 22, y: base - 44, width: 44, height: 44, rx: 3, fill: '#475569', stroke: '#1e293b', 'stroke-width': 3 })); txt(dyn, cx, base - 12, '?', 30, '#ffffff', 'middle', 800); }
        else if (kind === 'pillow') { dyn.appendChild(el('rect', { x: cx - 60, y: base - 56, width: 120, height: 56, rx: 26, fill: '#fce7f3', stroke: '#be185d', 'stroke-width': 3 })); txt(dyn, cx, base - 18, '?', 30, '#be185d', 'middle', 800); }
        else { dyn.appendChild(el('circle', { cx: cx, cy: base - 38, r: 38, fill: '#bef264', stroke: '#4d7c0f', 'stroke-width': 3 })); txt(dyn, cx, base - 28, '?', 30, '#365314', 'middle', 800); }
      }
      function render() {
        S.clear(dyn);
        var mass = B.items[st.item].g, sum = B.sum(st.list), tilt = B.tilt(mass, sum), th = tilt * Math.PI / 180;
        var PX = 320, PY = 140, L = 200, ex1 = PX - L * Math.cos(th), ey1 = PY + L * Math.sin(th), ex2 = PX + L * Math.cos(th), ey2 = PY - L * Math.sin(th), DROP = 120;
        dyn.appendChild(el('path', { d: 'M' + PX + ',' + PY + ' L' + (PX - 34) + ',374 L' + (PX + 34) + ',374 Z', fill: '#cbd5e1', stroke: '#64748b', 'stroke-width': 3 }));
        dyn.appendChild(el('rect', { x: PX - 80, y: 372, width: 160, height: 10, rx: 4, fill: '#94a3b8' }));
        [[ex1, ey1], [ex2, ey2]].forEach(function (e) {
          line(dyn, e[0], e[1], e[0] - 52, e[1] + DROP, '#64748b', 2); line(dyn, e[0], e[1], e[0] + 52, e[1] + DROP, '#64748b', 2);
          line(dyn, e[0] - 58, e[1] + DROP, e[0] + 58, e[1] + DROP, '#334155', 7, { 'stroke-linecap': 'round' });
        });
        line(dyn, ex1, ey1, ex2, ey2, '#334155', 9, { 'stroke-linecap': 'round' });
        dyn.appendChild(el('circle', { cx: PX, cy: PY, r: 9, fill: '#f59e0b', stroke: '#92400e', 'stroke-width': 3 }));
        drawItem(st.item, ex1, ey1 + DROP - 4);
        var y = ey2 + DROP - 4;
        st.list.forEach(function (w) {
          var ww = w === 500 ? 124 : w === 200 ? 112 : 100;   // wide enough for a size-30 label
          dyn.appendChild(el('rect', { x: ex2 - ww / 2, y: y - 32, width: ww, height: 31, rx: 4, fill: '#7c3aed', stroke: '#4c1d95', 'stroke-width': 2 }));
          txt(dyn, ex2, y - 6, w + ' g', 30, '#ffffff', 'middle', 800);
          y -= 32;
        });
        // names under the pans, clear of the beam whichever way it tips
        btxt(dyn, 120, 370, NAMES[st.item].vi, NAMES[st.item].en, 30, C.ink, 'middle', 800);
        btxt(dyn, 520, 370, 'Quả cân', 'Weights', 30, C.ink, 'middle', 800);
        KL.ui.clear(out);
        out.appendChild(bi({ vi: 'Đĩa phải: ' + sum + ' g', en: 'Right pan: ' + sum + ' g' }, 'span', 'wk-value'));
        var m;
        if (sum === mass) {
          var kg = B.kgText(mass);
          m = { vi: 'Thăng bằng! ' + NAMES[st.item].vi + ' nặng ' + mass + ' g' + (kg ? ' = ' + kg : '') + '.', en: 'Balanced! The ' + NAMES[st.item].en.toLowerCase() + ' weighs ' + mass + ' g' + (kg ? ' = ' + kg : '') + '.' };
          if (st.item === 'sugar') ctx.done('balance');
        } else if (sum < mass) m = { vi: 'Đĩa trái chúi xuống vì vật còn nặng hơn quả cân. Hãy thêm quả cân.', en: 'The left pan sinks: the object is heavier than the weights. Add a weight.' };
        else m = { vi: 'Đĩa phải chúi xuống vì quả cân nặng quá. Hãy bỏ bớt quả cân.', en: 'The right pan sinks: the weights are too heavy. Take one off.' };
        KL.ui.clear(msg).appendChild(bi(m));
      }
      render();
    })();

    /* ---------------- 3) JUG ---------------- */
    (function () {
      var pane = panes.jug, J = model.jug, st = { level: 0, changed: false, solved: false };
      var svg = S.create(640, 330, { alt: { vi: 'Ca đong có vạch ml, nước dâng lên khi rót', en: 'A measuring jug with ml marks; the water rises as you pour' } });
      var dyn = el('g'); svg.appendChild(dyn);
      var out = h('div.wk-readout', { 'data-role': 'jug-readout' });
      var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'jug-msg' });
      var range = h('input.wk-range', { type: 'range', min: 0, max: J.MAX, step: J.STEP, value: 0, 'data-role': 'jug-range', 'aria-label': 'ml' });
      range.addEventListener('input', function () { st.level = J.clamp(parseInt(range.value, 10)); st.changed = true; render(); });
      function pour(d) { st.level = J.pour(st.level, d); st.changed = true; render(); }
      pane.appendChild(svg);
      pane.appendChild(h('div.ms-row', null, [
        btn('jug-m10', '− 10 ml', function () { pour(-10); }), btn('jug-p10', '+ 10 ml', function () { pour(10); }),
        btn('jug-p50', '+ 50 ml', function () { pour(50); }), btn('jug-p100', '+ 100 ml', function () { pour(100); }),
        btn('jug-empty', { vi: 'Đổ hết', en: 'Empty' }, function () { st.level = 0; render(); })
      ]));
      pane.appendChild(h('div.wk-group', null, [bi({ vi: 'Hoặc kéo thanh trượt', en: 'Or drag the slider' }, 'span', 'wk-label'), range]));
      pane.appendChild(out); pane.appendChild(msg);
      function render() {
        S.clear(dyn);
        var TOP = 30, BOT = 290, H = BOT - TOP, JX = 250, JW = 150, y = BOT - st.level / J.MAX * H, v;
        range.value = st.level;
        dyn.appendChild(el('rect', { x: JX, y: y, width: JW, height: BOT - y, fill: '#7dd3fc', opacity: 0.85 }));
        dyn.appendChild(el('path', { d: 'M' + JX + ',' + (TOP - 10) + ' L' + JX + ',' + BOT + ' L' + (JX + JW) + ',' + BOT + ' L' + (JX + JW) + ',' + (TOP - 10), fill: 'none', stroke: '#0369a1', 'stroke-width': 5, 'stroke-linejoin': 'round' }));
        for (v = 0; v <= J.MAX; v += 10) {
          var yy = BOT - v / J.MAX * H, long = v % 50 === 0;
          line(dyn, JX, yy, JX + (long ? 34 : 16), yy, '#0c4a6e', long ? 2.5 : 1.4);
          if (v % 100 === 0) txt(dyn, JX - 10, yy + 10, v + ' ml', 30, '#0c4a6e', 'end', 800);
        }
        txt(dyn, JX + JW + 14, TOP + 10, '500 ml', 30, C.muted, 'start', 700);
        btxt(dyn, JX + JW + 14, TOP + 46, '= nửa lít', '= half a litre', 30, C.muted, 'start', 700);
        KL.ui.clear(out);
        out.appendChild(bi({ vi: 'Nước trong ca: ' + st.level + ' ml', en: 'Water in the jug: ' + st.level + ' ml' }, 'span', 'wk-value'));
        var m, b = J.between(st.level);
        if (st.level === 250 && st.changed) { m = { vi: 'Đủ 250 ml rồi! Bốn ca như vậy được 1000 ml = 1 lít.', en: 'Exactly 250 ml! Four jugs like this make 1000 ml = 1 litre.' }; ctx.done('jug'); }
        else if (st.level === 0) m = { vi: 'Ca đang rỗng. Hãy rót nước vào.', en: 'The jug is empty. Pour some water in.' };
        else if (b) m = { vi: 'Mặt nước nằm giữa ' + b[0] + ' ml và ' + b[1] + ' ml.', en: 'The water is between ' + b[0] + ' ml and ' + b[1] + ' ml.' };
        else m = { vi: 'Mặt nước đúng vạch ' + st.level + ' ml.', en: 'The water is exactly at the ' + st.level + ' ml mark.' };
        KL.ui.clear(msg).appendChild(bi(m));
      }
      render();
    })();

    /* ---------------- 4) THERMOMETER (reading only) ---------------- */
    (function () {
      var pane = panes.thermo, T = model.thermo, st = { sc: T.scenarios[0], okIds: {}, last: null };
      var svg = S.create(640, 380, { alt: { vi: 'Nhiệt kế có vạch °C', en: 'A thermometer with °C marks' } });
      var dyn = el('g'); svg.appendChild(dyn);
      var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'thermo-msg' });
      var optBox = h('div.ms-row', { 'data-role': 'thermo-options' });
      var scSeg = seg('thermo-s', T.scenarios.map(function (s) { return { value: s.id, label: { vi: s.vi, en: s.en } }; }), function () { return st.sc.id; },
        function (v) { st.sc = T.scenarios.filter(function (s) { return s.id === v; })[0]; st.last = null; render(); });
      pane.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Nhiệt kế đang đo', en: 'The thermometer is measuring' }, 'span', 'wk-label'), scSeg])]));
      pane.appendChild(svg);
      pane.appendChild(h('div.ms-row', null, [bi({ vi: 'Nhiệt kế chỉ bao nhiêu °C?', en: 'What does it read, in °C?' }, 'span', 'wk-label')]));
      pane.appendChild(optBox); pane.appendChild(msg);
      pane.appendChild(h('p.ms-note', null, bi({ vi: 'Con chỉ đọc nhiệt kế. Đừng tự đo nước nóng, vì nước sôi (100 °C) làm bỏng. Chỉ người lớn được đụng vào.', en: 'Reading only. Never measure hot water yourself: boiling water (100 °C) burns. Only adults handle it.' })));
      function render() {
        S.clear(dyn);
        var X = 440, BOT = 330, PXC = 5, v, y;
        function yOf(t) { return BOT - (t - T.MIN) * PXC; }
        dyn.appendChild(el('rect', { x: X - 14, y: yOf(T.MAX) - 6, width: 28, height: BOT - yOf(T.MAX) + 18, rx: 14, fill: '#ffffff', stroke: '#475569', 'stroke-width': 4 }));
        dyn.appendChild(el('circle', { cx: X, cy: BOT + 16, r: 22, fill: '#ef4444', stroke: '#475569', 'stroke-width': 4 }));
        dyn.appendChild(el('rect', { x: X - 7, y: yOf(st.sc.t), width: 14, height: BOT + 10 - yOf(st.sc.t), fill: '#ef4444' }));
        for (v = T.MIN; v <= T.MAX; v++) {
          y = yOf(v);
          var big = v % 10 === 0, mid = v % 5 === 0;
          line(dyn, X + 14, y, X + 14 + (big ? 24 : mid ? 16 : 9), y, '#334155', big ? 2.5 : 1.4);
          if (big) txt(dyn, X + 46, y + 10, String(v), 30, '#334155', 'start', 800);
        }
        txt(dyn, X + 92, yOf(T.MAX) + 10, '°C', 30, '#334155', 'start', 800);   // beside the top number: reads "50 °C"
        btxt(dyn, 200, 150, st.sc.vi, st.sc.en, 30, C.ink, 'middle', 800);
        KL.ui.clear(optBox);
        T.options(st.sc.t).forEach(function (o) {
          optBox.appendChild(btn('thermo-opt-' + o, o + ' °C', function () {
            if (o === st.sc.t) {
              st.okIds[st.sc.id] = true;
              KL.ui.clear(msg).appendChild(bi({ vi: 'Đúng! ' + o + ' °C.', en: 'Yes! ' + o + ' °C.' }));
              if (Object.keys(st.okIds).length >= 2) ctx.done('thermo');
            } else KL.ui.clear(msg).appendChild(bi({ vi: 'Chưa đúng. Tìm vạch số tròn chục gần nhất, rồi đếm từng vạch nhỏ lên hoặc xuống.', en: 'Not yet. Find the nearest labelled ten, then count the small marks up or down.' }));
          }));
        });
      }
      render();
      KL.ui.clear(msg).appendChild(bi({ vi: 'Nhìn các vạch rồi chọn số đúng.', en: 'Look at the marks, then choose the right number.' }));
    })();

    showTab('ruler');
    return { destroy: function () {} };
  }
  kitchenLab.model = model;

  KL.registerWidget('m3-measure/kitchen-lab', kitchenLab);
})(typeof window !== 'undefined' ? window : globalThis);
