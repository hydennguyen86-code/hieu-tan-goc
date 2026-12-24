/* [Opus] p8-density widgets.
 * "p8-density/lab": six metal blocks painted the same grey. Pick one, weigh it on an electronic scale, drop it into a
 * measuring cylinder holding 50 mL of water, read m and V, work out D = m/V and guess the substance from a density table.
 * Drawing rule: a block's drawn AREA is V x 144 px^2 and 1 mL of water is 1.6 px of height in a 90 px wide cylinder
 * (90 x 1.6 = 144 px^2), so the rise of the water you see matches the block you see.
 * Pure model: KL.widgets['p8-density/lab'].model (no DOM, unit-tested).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* Densities in kg/m3 at room temperature (rounded school values). Cooking oil varies, so it is marked "about".
   * No aluminium here: its 2700 is the answer of the practice question p-calc. */
  var TABLE = [
    { id: 'oil',       name: { vi: 'Dầu ăn', en: 'Cooking oil' }, D: 800, about: true },
    { id: 'water',     name: { vi: 'Nước',   en: 'Water' },       D: 1000 },
    { id: 'titanium',  name: { vi: 'Titan',  en: 'Titanium' },    D: 4500 },
    { id: 'iron',      name: { vi: 'Sắt',    en: 'Iron' },        D: 7800 },
    { id: 'copper',    name: { vi: 'Đồng',   en: 'Copper' },      D: 8900 }
  ];
  /* The six blocks: V in cm3, m in g (m = D in g/cm3 x V, written out so there is no rounding). */
  var BLOCKS = [
    { id: 1, sub: 'titanium',  V: 10, m: 45 },
    { id: 2, sub: 'iron',      V: 10, m: 78 },
    { id: 3, sub: 'copper',    V: 10, m: 89 },
    { id: 4, sub: 'titanium',  V: 30, m: 135 },
    { id: 5, sub: 'iron',      V: 20, m: 156 },
    { id: 6, sub: 'copper',    V: 30, m: 267 }
  ];
  var START_ML = 50, MAX_ML = 100;
  var PAIRS = [[1, 4], [2, 5], [3, 6]];   // same substance, different size
  var SAME_V = [1, 2, 3];                 // same volume, different substance

  function round(x, k) { var p = Math.pow(10, k == null ? 6 : k); return Math.round(x * p) / p; }

  var model = {
    TABLE: TABLE, BLOCKS: BLOCKS, START_ML: START_ML, MAX_ML: MAX_ML, PAIRS: PAIRS, SAME_V: SAME_V,
    /** D = m / V (any consistent units: g and cm3 give g/cm3, kg and m3 give kg/m3). NaN when V <= 0. */
    density: function (m, V) { return V > 0 ? round(m / V) : NaN; },
    /** kg/m3 -> g/cm3 (divide by 1000). */
    toGcm3: function (kgm3) { return round(kgm3 / 1000); },
    /** g/cm3 -> kg/m3 (multiply by 1000). */
    toKgm3: function (gcm3) { return round(gcm3 * 1000); },
    substance: function (id) { return TABLE.filter(function (s) { return s.id === id; })[0] || null; },
    block: function (id) { return BLOCKS.filter(function (b) { return b.id === id; })[0] || null; },
    /** Nearest table entry to a density D in kg/m3: { id, name, D, off } (off = relative difference). null if D is not a positive number. */
    guess: function (D) {
      if (!(D > 0) || !isFinite(D)) return null;
      var best = null;
      TABLE.forEach(function (s) { if (!best || Math.abs(s.D - D) < Math.abs(best.D - D)) best = s; });
      return { id: best.id, name: best.name, D: best.D, off: round(Math.abs(best.D - D) / best.D, 4) };
    },
    /** Water level in the cylinder (mL) with or without the block inside. */
    level: function (blockId, inside) { var b = model.block(blockId); return START_ML + (inside && b ? b.V : 0); },
    /** Everything the lab reads for one block: m (g), V1, V2 (mL), V (cm3), D in g/cm3 and kg/m3. */
    measure: function (blockId) {
      var b = model.block(blockId); if (!b) return null;
      var V1 = START_ML, V2 = model.level(blockId, true), V = V2 - V1, g = model.density(b.m, V);
      return { m: b.m, V1: V1, V2: V2, V: V, Dg: g, Dkg: model.toKgm3(g) };
    },
    /** Is the guessed substance right for this block? */
    check: function (blockId, subId) { var b = model.block(blockId); return !!b && b.sub === subId; },
    /** Drawn side of a block (px) so that its area is V x 144 px^2. */
    side: function (V) { return round(12 * Math.sqrt(V), 2); },
    /** Number text: Vietnamese decimal comma, groups of 3 with a space from 5 digits on (7800, 54 000). */
    num: function (x, lang) {
      var s = String(round(x, 3)), parts = s.split('.'), int = parts[0];
      if (int.replace('-', '').length >= 5) int = int.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
      return parts.length > 1 ? int + (lang === 'en' ? '.' : ',') + parts[1] : int;
    }
  };

  function lab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var st = { block: 2, place: 'table', weighed: false, measured: {}, right: {}, reported: {} };
    function markDone(id) { if (!st.reported[id]) { st.reported[id] = true; ctx.done(id); } }
    var W = 400, H = 270, PLAT = 196, CX = 110, CYL_X = 260, CYL_W = 90, BOT = 246, PX = 1.6;
    var N = model.num;
    KL.ui.addStyle('p8-density', '.dn8-lab .wk-seg button{min-height:46px;min-width:46px}.dn8-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;margin-top:.6rem}' +
      '.dn8-lab .wk-btn:disabled,.dn8-lab .wk-seg button:disabled{opacity:.35;cursor:not-allowed}.dn8-log{margin:.2rem 0 0;padding-left:1.3rem;font-size:.9rem;font-weight:700}' +
      '.dn8-lab .kl-svg{max-width:460px;display:block;margin:0 auto}.dn8-lab>.wk-controls,.dn8-lab>.wk-group{margin-top:.8rem}');
    var wrap = h('div.dn8-lab');
    host.appendChild(wrap);

    var svg = S.create(W, H, { alt: { vi: 'Cân điện tử bên trái, bình chia độ có nước bên phải', en: 'An electronic scale on the left, a measuring cylinder with water on the right' } });
    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var log = h('ol.dn8-log', { 'data-role': 'log' });

    function seg(label, options, get, set, role) {
      /* the buttons are built once and only their state changes, so the keyboard focus stays on the button just pressed */
      var box = h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': KL.i18n.plain(label) });
      var btns = options.map(function (o) {
        var b = h('button', { type: 'button', 'data-value': String(o.value), onclick: function () { set(o.value); } }, bi(o.label));
        box.appendChild(b);
        return b;
      });
      function draw() {
        options.forEach(function (o, i) {
          btns[i].setAttribute('aria-pressed', get() === o.value ? 'true' : 'false');
          btns[i].disabled = !!(o.off && o.off());
        });
      }
      draw();
      var g = h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
      g.redraw = draw;
      return g;
    }

    var pick = seg({ vi: 'Chọn khối', en: 'Pick a block' }, BLOCKS.map(function (b) { return { value: b.id, label: { vi: 'Khối ' + b.id, en: 'Block ' + b.id } }; }),
      function () { return st.block; }, function (v) { st.block = v; st.place = 'table'; st.weighed = false; st.guess = null; render(); }, 'block');
    var weighBtn = h('button.wk-btn', { type: 'button', 'data-role': 'weigh', onclick: function () { st.place = 'scale'; st.weighed = true; render(); } },
      bi({ vi: '1. Đặt lên cân', en: '1. Put on the scale' }));
    var dropBtn = h('button.wk-btn', { type: 'button', 'data-role': 'drop', onclick: function () { if (!st.weighed) return; st.place = 'cylinder'; afterDrop(); render(); } },
      bi({ vi: '2. Thả vào bình chia độ', en: '2. Drop into the cylinder' }));
    var guessSeg = seg({ vi: 'Khối này làm bằng chất gì?', en: 'What is this block made of?' },
      ['titanium', 'iron', 'copper'].map(function (id) { return { value: id, label: model.substance(id).name, off: function () { return st.place !== 'cylinder'; } }; }),
      function () { return st.guess; }, function (v) { st.guess = v; if (model.check(st.block, v)) { st.right[st.block] = true; if (Object.keys(st.right).length >= 3) markDone('guess'); } render(); }, 'guess');

    var table = h('div.wk-readout', { 'data-role': 'table' });
    TABLE.forEach(function (s) {
      table.appendChild(bi({ vi: s.name.vi + (s.about ? ' khoảng ' : ' ') + N(s.D, 'vi'), en: s.name.en + (s.about ? ' about ' : ' ') + N(s.D, 'en') }, 'span', 'wk-value'));
    });

    wrap.appendChild(svg);
    wrap.appendChild(h('div.wk-controls', null, [pick]));
    wrap.appendChild(h('div.dn8-row', null, [weighBtn, dropBtn]));
    wrap.appendChild(readout);
    wrap.appendChild(msg);
    wrap.appendChild(h('div.wk-controls', null, [guessSeg]));
    wrap.appendChild(h('div.wk-group', null, [bi({ vi: 'Bảng khối lượng riêng (kg/m³)', en: 'Density table (kg/m³)' }, 'span', 'wk-label'), table]));
    wrap.appendChild(h('div.wk-group', null, [bi({ vi: 'Sổ ghi các khối đã đo', en: 'Notebook: blocks measured' }, 'span', 'wk-label'), log]));

    function afterDrop() {
      var r = model.measure(st.block);
      if (!st.measured[st.block]) {
        st.measured[st.block] = r;
        var row = h('li', null, bi({ vi: 'Khối ' + st.block + ': m = ' + r.m + ' g, V = ' + r.V + ' cm³, D = ' + N(r.Dkg, 'vi') + ' kg/m³',
          en: 'Block ' + st.block + ': m = ' + r.m + ' g, V = ' + r.V + ' cm³, D = ' + N(r.Dkg, 'en') + ' kg/m³' }));
        log.appendChild(row);
      }
      markDone('measure');
      if (SAME_V.every(function (id) { return st.measured[id]; })) markDone('equal-v');
      if (PAIRS.some(function (p) { return st.measured[p[0]] && st.measured[p[1]]; })) markDone('same');
    }

    function blockSvg(cx, bottom, b) {
      var s = model.side(b.V), x = cx - s / 2, y = bottom - s;
      return [el('rect', { x: x, y: y, width: s, height: s, rx: 5, fill: '#94a3b8', stroke: '#334155', 'stroke-width': 2.5, 'data-role': 'block' }),
        el('text', { x: cx, y: y + s / 2 + 7, 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 800, fill: '#0f172a', text: String(b.id) })];
    }
    function add(nodes) { nodes.forEach(function (n) { svg.appendChild(n); }); }

    function drawSvg() {
      var b = model.block(st.block), inside = st.place === 'cylinder', lvl = model.level(st.block, inside), i;
      S.clear(svg);
      svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, rx: 16, fill: '#f8fafc' }));
      /* electronic scale */
      add([el('rect', { x: 30, y: PLAT, width: 160, height: 10, rx: 4, fill: '#64748b' }),
        el('rect', { x: 40, y: PLAT + 10, width: 140, height: 46, rx: 8, fill: '#e2e8f0', stroke: '#64748b', 'stroke-width': 2.5 }),
        el('rect', { x: 62, y: PLAT + 18, width: 96, height: 30, rx: 5, fill: '#0f172a' }),
        el('text', { x: CX, y: PLAT + 41, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 800, fill: '#4ade80', 'data-role': 'scale-reading',
          text: (st.place === 'scale' ? b.m : 0) + ' g' })]);
      /* measuring cylinder: inner width 90, 1 mL = 1.6 px, 0 to 100 mL */
      var top = BOT - MAX_ML * PX;
      svg.appendChild(el('rect', { x: CYL_X, y: BOT - lvl * PX, width: CYL_W, height: lvl * PX, fill: '#bfdbfe' }));
      svg.appendChild(el('line', { x1: CYL_X, y1: BOT - lvl * PX, x2: CYL_X + CYL_W, y2: BOT - lvl * PX, stroke: '#2563eb', 'stroke-width': 2.5, 'data-role': 'water-level' }));
      if (inside) add(blockSvg(CYL_X + CYL_W / 2, BOT, b));
      if (inside) svg.appendChild(el('line', { x1: CYL_X - 4, y1: BOT - START_ML * PX, x2: CYL_X + CYL_W + 4, y2: BOT - START_ML * PX, stroke: '#64748b', 'stroke-width': 2, 'stroke-dasharray': '6 5' }));
      svg.appendChild(el('path', { d: 'M' + CYL_X + ',' + (top - 14) + ' L' + CYL_X + ',' + BOT + ' L' + (CYL_X + CYL_W) + ',' + BOT + ' L' + (CYL_X + CYL_W) + ',' + (top - 14),
        fill: 'none', stroke: '#334155', 'stroke-width': 3, 'stroke-linejoin': 'round' }));
      svg.appendChild(el('rect', { x: CYL_X - 20, y: BOT, width: CYL_W + 40, height: 8, rx: 3, fill: '#334155' }));
      for (i = 10; i <= MAX_ML; i += 10) {
        var y = BOT - i * PX;
        svg.appendChild(el('line', { x1: CYL_X, y1: y, x2: CYL_X + (i % 20 ? 10 : 18), y2: y, stroke: '#334155', 'stroke-width': 2 }));
        if (i % 20 === 0) svg.appendChild(el('text', { x: CYL_X - 6, y: y + 7, 'text-anchor': 'end', 'font-size': 21, 'font-weight': 700, fill: '#334155', text: String(i) }));
      }
      svg.appendChild(el('text', { x: CYL_X + CYL_W + 8, y: top + 7, 'font-size': 21, 'font-weight': 800, fill: '#334155', text: 'mL' }));
      /* the block: waiting above the scale, on the scale, or in the water */
      if (st.place === 'scale') add(blockSvg(CX, PLAT, b));
      if (st.place === 'table') {
        add(blockSvg(CX, 116, b));
        svg.appendChild(el('path', { d: 'M' + CX + ',126 L' + CX + ',180 M' + (CX - 8) + ',170 L' + CX + ',182 L' + (CX + 8) + ',170', fill: 'none', stroke: '#94a3b8', 'stroke-width': 3, 'stroke-dasharray': '5 4', 'stroke-linecap': 'round' }));
      }
    }

    function render() {
      var b = model.block(st.block), r = model.measure(st.block), m;
      pick.redraw(); guessSeg.redraw();
      dropBtn.disabled = !st.weighed || st.place === 'cylinder';
      weighBtn.disabled = st.place !== 'table';
      drawSvg();
      KL.ui.clear(readout);
      if (st.weighed) readout.appendChild(bi({ vi: 'm = ' + b.m + ' g', en: 'm = ' + b.m + ' g' }, 'span', 'wk-value'));
      if (st.place === 'cylinder') {
        readout.appendChild(bi({ vi: 'V = ' + r.V2 + ' − ' + r.V1 + ' = ' + r.V + ' cm³', en: 'V = ' + r.V2 + ' − ' + r.V1 + ' = ' + r.V + ' cm³' }, 'span', 'wk-value'));
        readout.appendChild(bi({ vi: 'D = ' + r.m + ' : ' + r.V + ' = ' + N(r.Dg, 'vi') + ' g/cm³ = ' + N(r.Dkg, 'vi') + ' kg/m³',
          en: 'D = ' + r.m + ' / ' + r.V + ' = ' + N(r.Dg, 'en') + ' g/cm³ = ' + N(r.Dkg, 'en') + ' kg/m³' }, 'span', 'wk-value'));
      }
      if (st.place === 'table') m = { vi: 'Khối ' + b.id + ' đang chờ. Con đặt nó lên cân trước, khi khối còn khô.', en: 'Block ' + b.id + ' is waiting. Put it on the scale first, while it is still dry.' };
      else if (st.place === 'scale') m = { vi: 'Cân chỉ ' + b.m + ' g. Giờ con thả khối vào bình chia độ đang có ' + START_ML + ' mL nước.', en: 'The scale reads ' + b.m + ' g. Now drop the block into the cylinder, which holds ' + START_ML + ' mL of water.' };
      else if (!st.guess) m = { vi: 'Nước dâng từ ' + r.V1 + ' mL lên ' + r.V2 + ' mL, vậy khối chiếm ' + r.V + ' cm³ (1 mL = 1 cm³). Con so D với bảng rồi đoán chất.',
        en: 'The water rose from ' + r.V1 + ' mL to ' + r.V2 + ' mL, so the block takes up ' + r.V + ' cm³ (1 mL = 1 cm³). Compare D with the table and guess the substance.' };
      else if (model.check(st.block, st.guess)) m = { vi: 'Đúng rồi! ' + N(r.Dkg, 'vi') + ' kg/m³ khớp với ' + model.substance(st.guess).name.vi.toLowerCase() + ' trong bảng.',
        en: 'Right! ' + N(r.Dkg, 'en') + ' kg/m³ matches ' + model.substance(st.guess).name.en.toLowerCase() + ' in the table.' };
      else { var s = model.substance(st.guess); m = { vi: 'Chưa khớp. ' + s.name.vi + ' có D = ' + N(s.D, 'vi') + ' kg/m³, còn khối này ' + N(r.Dkg, 'vi') + ' kg/m³. Con nhìn lại bảng nhé.',
        en: 'Not a match. ' + s.name.en + ' has D = ' + N(s.D, 'en') + ' kg/m³, but this block has ' + N(r.Dkg, 'en') + ' kg/m³. Look at the table again.' }; }
      KL.ui.clear(msg).appendChild(bi(m));
    }
    render();
    return { destroy: function () {} };
  }
  lab.model = model;

  KL.registerWidget('p8-density/lab', lab);
})(typeof window !== 'undefined' ? window : globalThis);
