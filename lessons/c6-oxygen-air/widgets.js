/* [Opus] c6-oxygen-air widgets: "air-lab" = (1) a candle under an upturned glass standing in a basin of limewater
 * (the KHTN 6 Bai 11 experiment): pick the glass size, cover the candle, watch the water rise about 1/5 and the candle go out;
 * (2) a 100-square grid: colour 78 squares nitrogen, 21 oxygen, 1 "other gases" (each square = 1% of the air by volume).
 * Pure model: KL.widgets['c6-oxygen-air/air-lab'].model (no DOM). Its drawing helpers jarSvg / gridSvg / pieSvg return SVG
 * strings, so lesson.js draws its pictures with exactly the same jar, grid and pie as the lab.
 * Counting classes for tests: <rect class="cell nitrogen|oxygen|other|empty">, <path class="slice nitrogen|oxygen|other" data-percent>,
 * <rect class="jar-water" data-rise> (the water that rose inside the glass), <path class="flame">, <path class="smoke">,
 * <path class="mark"> (the 4 lines that split the glass into 5 equal parts).
 * The burning time is a SIMPLE ESTIMATE: proportional to the volume of air in the glass, BURN_K = 0.06 s per ml
 * (250 ml -> 15 s, 500 ml -> 30 s, 1000 ml -> 60 s) for one small candle. The widget says so on screen.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var COMPOSITION = [   // KHTN 6 (Ket noi tri thuc) Hinh 11.3: air by volume, approximately
    { id: 'nitrogen', percent: 78, vi: 'nitrogen', en: 'nitrogen' },
    { id: 'oxygen', percent: 21, vi: 'oxygen', en: 'oxygen' },
    { id: 'other', percent: 1, vi: 'carbon dioxide, hơi nước, khí khác', en: 'carbon dioxide, water vapour, other gases' }
  ];
  var FILL = { nitrogen: '#60a5fa', oxygen: '#fb923c', other: '#a78bfa', empty: '#ffffff' };
  var EDGE = { nitrogen: '#1d4ed8', oxygen: '#c2410c', other: '#6d28d9', empty: '#cbd5e1' };
  var GASES = ['nitrogen', 'oxygen', 'other'];
  var BURN_K = 0.06;            // seconds of burning per ml of air in the glass (illustrative estimate)
  var RISE = 1 / 5;             // the water rises about 1/5 of the glass: the part oxygen used to fill
  var SIZES = [250, 500, 1000]; // glass sizes in the lab, ml

  function f1(v) { return +v.toFixed(1); }

  var model = {
    COMPOSITION: COMPOSITION, GASES: GASES, BURN_K: BURN_K, RISE: RISE, SIZES: SIZES, FILL: FILL, EDGE: EDGE,
    /** Air by volume (SGK): nitrogen 78, oxygen 21, other 1. A fresh copy; the percents add up to 100. */
    airComposition: function () { return COMPOSITION.map(function (c) { return { id: c.id, percent: c.percent, vi: c.vi, en: c.en }; }); },
    /** Estimated burning time (s) of one small candle under a glass holding volumeMl of air: proportional, BURN_K s per ml. */
    burnSeconds: function (volumeMl) { return Math.round(Math.max(0, volumeMl) * BURN_K); },
    /** Oxygen in the glass at the start (ml): 21% of the air. */
    oxygenMl: function (volumeMl) { return Math.round(volumeMl * 21 / 100); },
    /** Water that rises into the glass by the end (ml): about 1/5 of the glass. */
    riseMl: function (volumeMl) { return Math.round(volumeMl * RISE); },
    /** The jar at simulated time t (s) after covering: still burning?, part of the glass filled by risen water (0..1/5). */
    candleState: function (volumeMl, t) {
      var burn = model.burnSeconds(volumeMl), tt = Math.max(0, Math.min(t, burn));
      return { lit: t < burn, t: tt, burn: burn, rise: burn ? RISE * tt / burn : RISE };
    },
    /** 100 squares, one gas id each, filled in order nitrogen, oxygen, other, then 'empty'.
     *  composition: [{ id, percent }] (default: the air) or a counts object { nitrogen, oxygen, other }. */
    gridCells: function (composition) {
      var list = composition || COMPOSITION, out = [];
      if (!Array.isArray(list)) list = GASES.map(function (g) { return { id: g, percent: list[g] || 0 }; });
      list.forEach(function (c) { for (var i = 0; i < c.percent && out.length < 100; i++) out.push(c.id); });
      while (out.length < 100) out.push('empty');
      return out;
    },
    emptyCounts: function () { return { nitrogen: 0, oxygen: 0, other: 0 }; },
    total: function (counts) { return GASES.reduce(function (s, g) { return s + (counts[g] || 0); }, 0); },
    /** Add d squares (may be negative) of one gas; never below 0, never more than 100 squares in all. Returns new counts. */
    addCells: function (counts, gas, d) {
      var c = { nitrogen: counts.nitrogen || 0, oxygen: counts.oxygen || 0, other: counts.other || 0 };
      var room = 100 - model.total(c);
      c[gas] = Math.max(0, c[gas] + Math.min(d, room));
      return c;
    },
    /** Compare a grid with the air: ok when exactly 78 / 21 / 1. diff = counts minus the right number, per gas. */
    checkGrid: function (counts) {
      var diff = {}, ok = true;
      COMPOSITION.forEach(function (c) { diff[c.id] = (counts[c.id] || 0) - c.percent; if (diff[c.id]) ok = false; });
      return { ok: ok, total: model.total(counts), diff: diff };
    },

    jarSvg: jarSvg, gridSvg: gridSvg, pieSvg: pieSvg, candleSvg: candleSvg
  };

  /* ---------- drawings (SVG strings) ---------- */

  /** A candle whose bottom is at (x, y); height h. lit: flame above, else a curl of smoke. */
  function candleSvg(x, y, lit, h) {
    h = h || 34;
    var top = y - h, s = '<rect x="' + (x - 9) + '" y="' + top + '" width="18" height="' + h + '" rx="3" fill="#fef9c3" stroke="#a16207" stroke-width="2.5"/>' +
      '<path d="M' + x + ',' + top + ' L' + x + ',' + (top - 6) + '" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>';
    var b = top - 4;
    if (lit) {
      s += '<path class="flame" d="M' + x + ',' + (b - 26) + ' C' + (x + 11) + ',' + (b - 10) + ' ' + (x + 9) + ',' + b + ' ' + x + ',' + b + ' C' + (x - 9) + ',' + b + ' ' + (x - 11) + ',' + (b - 10) + ' ' + x + ',' + (b - 26) +
        ' Z" fill="#f97316" stroke="#c2410c" stroke-width="2"/>' +
        '<path d="M' + x + ',' + (b - 13) + ' C' + (x + 5) + ',' + (b - 6) + ' ' + (x + 4) + ',' + (b - 2) + ' ' + x + ',' + (b - 2) + ' C' + (x - 4) + ',' + (b - 2) + ' ' + (x - 5) + ',' + (b - 6) + ' ' + x + ',' + (b - 13) + ' Z" fill="#fde047"/>';
    } else {
      s += '<path class="smoke" d="M' + x + ',' + (b - 2) + ' c-7,-5 7,-10 0,-15 c-7,-5 6,-9 2,-14" fill="none" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/>';
    }
    return s;
  }

  /** The candle-and-glass experiment. (cx, waterY): centre line and the water level of the basin.
   *  opts: { k: glass scale (1 = 150 high inside, 80 wide), covered: glass over the candle, lit: candle burning,
   *          rise: part of the glass (0..1/5) filled by water that rose, marks: draw the 4 lines splitting the glass in 5 }.
   *  Natural extent: x cx-110..cx+110, y waterY-150k-4..waterY+44. */
  function jarSvg(cx, waterY, opts) {
    opts = opts || {};
    var k = opts.k || 1, HJ = 150 * k, WJ = 40 * k, BW = 110, floor = waterY + 40, s = '';
    // basin with limewater
    s += '<rect x="' + (cx - BW) + '" y="' + waterY + '" width="' + 2 * BW + '" height="40" fill="#dbeafe"/>';
    s += '<path d="M' + (cx - BW) + ',' + waterY + ' L' + (cx + BW) + ',' + waterY + '" stroke="#3b82f6" stroke-width="3"/>';
    // stand
    s += '<rect x="' + (cx - 16) + '" y="' + (waterY - 40) + '" width="32" height="80" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/>';
    if (opts.covered) {
      var top = waterY - HJ, rise = Math.max(0, Math.min(RISE, opts.rise || 0)), wy = f1(waterY - rise * HJ);
      // air inside the glass (white), then the water that rose (darker blue)
      s += '<rect x="' + (cx - WJ) + '" y="' + top + '" width="' + 2 * WJ + '" height="' + HJ + '" fill="#ffffff" fill-opacity="0.8"/>';
      if (rise > 0) s += '<rect class="jar-water" data-rise="' + f1(rise) + '" x="' + (cx - WJ) + '" y="' + wy + '" width="' + 2 * WJ + '" height="' + f1(waterY - wy) + '" fill="#93c5fd"/>' +
        '<path d="M' + (cx - WJ) + ',' + wy + ' L' + (cx + WJ) + ',' + wy + '" stroke="#2563eb" stroke-width="3"/>';
      // stand again over the water so it stays visible
      s += '<rect x="' + (cx - 16) + '" y="' + (waterY - 40) + '" width="32" height="40" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/>';
    }
    s += candleSvg(cx, waterY - 40, !!opts.lit);
    if (opts.covered) {
      if (opts.marks) for (var j = 1; j <= 4; j++) {
        var my = f1(waterY - j * HJ / 5);
        s += '<path class="mark" d="M' + (cx + WJ - 14) + ',' + my + ' L' + (cx + WJ) + ',' + my + '" stroke="#475569" stroke-width="2.5"/>';
      }
      // the glass: walls go down into the water, rounded closed top
      var r = 10, t0 = waterY - HJ;
      s += '<path d="M' + (cx - WJ) + ',' + (waterY + 26) + ' L' + (cx - WJ) + ',' + (t0 + r) + ' Q' + (cx - WJ) + ',' + t0 + ' ' + (cx - WJ + r) + ',' + t0 +
        ' L' + (cx + WJ - r) + ',' + t0 + ' Q' + (cx + WJ) + ',' + t0 + ' ' + (cx + WJ) + ',' + (t0 + r) + ' L' + (cx + WJ) + ',' + (waterY + 26) +
        '" fill="none" stroke="#475569" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>';
    }
    // basin walls on top
    s += '<path d="M' + (cx - BW) + ',' + (waterY - 18) + ' L' + (cx - BW) + ',' + floor + ' L' + (cx + BW) + ',' + floor + ' L' + (cx + BW) + ',' + (waterY - 18) +
      '" fill="none" stroke="#475569" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>';
    return s;
  }

  /** A 10 x 10 grid; top-left (x, y), squares `cell` wide with a 2-unit gap. cells: 100 gas ids from gridCells(). */
  function gridSvg(x, y, cell, cells) {
    var s = '', step = cell + 2;
    for (var i = 0; i < 100; i++) {
      var g = cells[i] || 'empty', cx = x + (i % 10) * step, cy = y + Math.floor(i / 10) * step;
      s += '<rect class="cell ' + g + '" x="' + cx + '" y="' + cy + '" width="' + cell + '" height="' + cell + '" rx="' + Math.max(2, Math.round(cell / 8)) +
        '" fill="' + FILL[g] + '" stroke="' + EDGE[g] + '" stroke-width="1.5"/>';
    }
    return s;
  }

  function polar(cx, cy, r, deg) {   // degrees clockwise from 12 o'clock
    var a = (deg - 90) * Math.PI / 180;
    return { x: f1(cx + r * Math.cos(a)), y: f1(cy + r * Math.sin(a)) };
  }
  /** Pie of the air: slices in order nitrogen, oxygen, other, clockwise from `start` degrees (0 = 12 o'clock);
   *  angle of each slice = percent x 3.6 degrees. */
  function pieSvg(cx, cy, r, composition, start) {
    var list = composition || COMPOSITION, s = '', at = start || 0;
    list.forEach(function (c) {
      var a0 = at, a1 = at + c.percent * 3.6, p0 = polar(cx, cy, r, a0), p1 = polar(cx, cy, r, a1);
      s += '<path class="slice ' + c.id + '" data-percent="' + c.percent + '" d="M' + cx + ',' + cy + ' L' + p0.x + ',' + p0.y + ' A' + r + ',' + r + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 1 ' + p1.x + ',' + p1.y +
        ' Z" fill="' + FILL[c.id] + '" stroke="#ffffff" stroke-width="1.5" stroke-linejoin="round"/>';
      at = a1;
    });
    return s;
  }

  /* ---------- the lab ---------- */
  function airLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var st = { view: 'jar', size: 500, t: 0, phase: 'ready', runs: [], counts: model.emptyCounts(), gas: 'nitrogen' };
    var timer = null;
    KL.ui.addStyle('c6-oxygen-air', '.ox6-lab .wk-seg button{min-height:46px}.ox6-pane[hidden]{display:none}' +
      '.ox6-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}.ox6-row .wk-btn{min-height:48px;min-width:56px;font-size:1rem}' +
      '.ox6-row .wk-btn:disabled{opacity:.35;cursor:not-allowed}.ox6-dot{display:inline-block;width:14px;height:14px;border-radius:4px;margin-right:.3rem;vertical-align:-2px}' +
      '.ox6-ok{background:#dcfce7!important}.ox6-warn{background:#fef3c7!important}.ox6-runs{margin:.4rem 0 0;padding-left:1.2rem}');
    var wrap = h('div.ox6-lab');
    host.appendChild(wrap);

    function seg(label, role, options, get, set) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); } }, o.dot ? [h('span.ox6-dot', { style: 'background:' + FILL[o.value] }), bi(o.label)] : bi(o.label)));
        });
      }
      draw();
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }
    function btn(role, label, fn) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: fn }, typeof label === 'string' ? label : bi(label)); }
    function g(markup) { var n = el('g'); n.innerHTML = markup; return n; }
    function say(box, text, tone) { box.className = 'wk-msg' + (tone ? ' ox6-' + tone : ''); KL.ui.clear(box).appendChild(bi(text)); }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn thí nghiệm', en: 'Choose an activity' }, 'view', [
      { value: 'jar', label: { vi: 'Cốc úp nến', en: 'Candle under a glass' } },
      { value: 'grid', label: { vi: 'Lưới 100 ô', en: '100-square grid' } }
    ], function () { return st.view; }, function (v) { st.view = v; show(); })]));

    /* ---------- JAR ---------- */
    var jarPane = h('div.ox6-pane');
    var jarSvgEl = S.create(400, 262, { alt: { vi: 'Cây nến trên giá đỡ trong chậu nước vôi trong, có thể úp cốc thuỷ tinh lên', en: 'A candle on a stand in a basin of limewater; a glass can be put over it' } });
    var jarOut = h('div.wk-readout', { 'data-role': 'jar-out' });
    var jarMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'jar-msg' });
    var runList = h('ol.ox6-runs', { 'data-role': 'runs' });
    var sizeSeg = seg({ vi: 'Cỡ cốc', en: 'Glass size' }, 'size', SIZES.map(function (v) { return { value: v, label: { vi: v + ' ml', en: v + ' ml' } }; }),
      function () { return st.size; }, function (v) { stop(); st.size = v; st.t = 0; st.phase = 'ready'; drawJar(); });
    var bCover = btn('cover', { vi: 'Úp cốc lên nến', en: 'Cover the candle' }, function () { start(); });
    var bReset = btn('reset', { vi: 'Làm lại', en: 'Start again' }, function () { stop(); st.t = 0; st.phase = 'ready'; drawJar(); });
    jarPane.appendChild(h('div.wk-controls', null, [sizeSeg]));
    jarPane.appendChild(jarSvgEl);
    jarPane.appendChild(h('div.ox6-row', null, [bCover, bReset]));
    jarPane.appendChild(jarOut); jarPane.appendChild(jarMsg); jarPane.appendChild(runList);
    jarPane.appendChild(bi({ vi: 'Mô hình đơn giản: thời gian cháy được ước lượng tỉ lệ thuận với thể tích cốc, 0,06 giây cho mỗi ml (một cây nến nhỏ). Thí nghiệm có lửa: chỉ làm cùng bố mẹ hoặc thầy cô.',
      en: 'Simple model: the burning time is estimated as proportional to the glass volume, 0.06 s per ml (one small candle). This experiment uses fire: only do it with a parent or teacher.' }, 'p', 'muted'));

    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function start() {
      if (st.phase !== 'ready') return;
      st.phase = 'burning'; st.t = 0;
      if (S.reducedMotion && S.reducedMotion()) { st.t = model.burnSeconds(st.size); finish(); return; }
      drawJar();
      timer = setInterval(function () {   // 1 simulated second every 0.1 s
        st.t += 1;
        if (!model.candleState(st.size, st.t).lit) finish(); else drawJar();
      }, 100);
    }
    function finish() {
      stop(); st.phase = 'out';
      st.runs.push({ size: st.size, burn: model.burnSeconds(st.size) });
      drawJar();
      ctx.done('burn');
      var sizes = {}; st.runs.forEach(function (r) { sizes[r.size] = true; });
      if (Object.keys(sizes).length >= 2) ctx.done('sizes');
    }
    function drawJar() {
      var c = model.candleState(st.size, st.t), k = Math.cbrt(st.size / 500), covered = st.phase !== 'ready';
      S.clear(jarSvgEl);
      jarSvgEl.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 262, rx: 12, fill: '#f8fafc' }));
      jarSvgEl.appendChild(g(jarSvg(200, 214, { k: k, covered: covered, lit: st.phase !== 'out', rise: covered ? c.rise : 0, marks: covered })));
      if (st.phase === 'out') {
        var y5 = f1(214 - 150 * k / 5);
        jarSvgEl.appendChild(g('<path d="M' + (200 + 40 * k + 8) + ',' + y5 + ' L' + (200 + 40 * k + 40) + ',' + y5 + '" stroke="#2563eb" stroke-width="3"/>' +
          '<text x="' + (200 + 40 * k + 46) + '" y="' + (y5 + 9) + '" font-size="26" font-weight="800" fill="#1d4ed8">1/5</text>'));
      }
      bCover.disabled = st.phase !== 'ready'; bReset.disabled = st.phase === 'ready';
      KL.ui.clear(jarOut);
      [{ vi: 'Cốc: ' + st.size + ' ml không khí', en: 'Glass: ' + st.size + ' ml of air' },
        { vi: 'Oxygen lúc đầu: khoảng ' + model.oxygenMl(st.size) + ' ml', en: 'Oxygen at the start: about ' + model.oxygenMl(st.size) + ' ml' },
        { vi: 'Thời gian: ' + c.t + ' giây', en: 'Time: ' + c.t + ' s' }
      ].forEach(function (x) { jarOut.appendChild(bi(x, 'span', 'wk-value')); });
      jarOut.setAttribute('data-phase', st.phase);
      if (st.phase === 'ready') say(jarMsg, { vi: 'Chọn cỡ cốc rồi bấm “Úp cốc lên nến”. Con đoán xem nến cháy được bao lâu, nước dâng cao tới đâu?', en: 'Pick a glass size, then press “Cover the candle”. Guess: how long will it burn, and how high will the water rise?' });
      else if (st.phase === 'burning') say(jarMsg, { vi: 'Nến đang dùng dần oxygen trong cốc. Nước dâng lên chiếm chỗ phần oxygen đã mất.', en: 'The candle is using up the oxygen in the glass. Water rises to take the place of the oxygen that is used.' });
      else say(jarMsg, { vi: 'Nến tắt sau khoảng ' + c.burn + ' giây. Nước chỉ dâng khoảng 1/5 cốc (khoảng ' + model.riseMl(st.size) + ' ml). Phần 4/5 phía trên vẫn là khí, chủ yếu là nitrogen.',
        en: 'The candle went out after about ' + c.burn + ' s. The water rose only about 1/5 of the glass (about ' + model.riseMl(st.size) + ' ml). The top 4/5 is still gas, mostly nitrogen.' }, 'ok');
      KL.ui.clear(runList);
      st.runs.forEach(function (r) { runList.appendChild(bi({ vi: 'Cốc ' + r.size + ' ml: nến cháy khoảng ' + r.burn + ' giây', en: r.size + ' ml glass: burned about ' + r.burn + ' s' }, 'li')); });
    }

    /* ---------- GRID ---------- */
    var gridPane = h('div.ox6-pane');
    var gridSvgEl = S.create(400, 372, { alt: { vi: 'Lưới 100 ô vuông, mỗi ô là 1% thể tích không khí', en: 'A grid of 100 squares; each square is 1% of the air by volume' } });
    var gridOut = h('div.wk-readout', { 'data-role': 'grid-out' });
    var gridMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'grid-msg' });
    var gasSeg = seg({ vi: 'Tô ô cho khí', en: 'Colour squares for' }, 'gas', [
      { value: 'nitrogen', label: { vi: 'Nitrogen', en: 'Nitrogen' }, dot: true },
      { value: 'oxygen', label: { vi: 'Oxygen', en: 'Oxygen' }, dot: true },
      { value: 'other', label: { vi: 'Khí khác', en: 'Other gases' }, dot: true }
    ], function () { return st.gas; }, function (v) { st.gas = v; });
    function step(d) { st.counts = model.addCells(st.counts, st.gas, d); drawGrid(); }
    gridPane.appendChild(h('div.wk-controls', null, [gasSeg]));
    gridPane.appendChild(h('div.ox6-row', null, [btn('minus10', '−10', function () { step(-10); }), btn('minus1', '−1', function () { step(-1); }),
      btn('plus1', '+1', function () { step(1); }), btn('plus10', '+10', function () { step(10); }),
      btn('clear', { vi: 'Xoá hết', en: 'Clear' }, function () { st.counts = model.emptyCounts(); drawGrid(); })]));
    gridPane.appendChild(gridSvgEl); gridPane.appendChild(gridOut); gridPane.appendChild(gridMsg);

    function drawGrid() {
      S.clear(gridSvgEl);
      gridSvgEl.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 372, rx: 12, fill: '#f8fafc' }));
      gridSvgEl.appendChild(g(gridSvg(21, 7, 34, model.gridCells(st.counts))));
      var r = model.checkGrid(st.counts), c = st.counts;
      KL.ui.clear(gridOut);
      [{ vi: 'Nitrogen: ' + c.nitrogen + ' ô', en: 'Nitrogen: ' + c.nitrogen + ' squares' }, { vi: 'Oxygen: ' + c.oxygen + ' ô', en: 'Oxygen: ' + c.oxygen + ' squares' },
        { vi: 'Khí khác: ' + c.other + ' ô', en: 'Other gases: ' + c.other + (c.other === 1 ? ' square' : ' squares') }, { vi: 'Đã tô: ' + r.total + '/100', en: 'Coloured: ' + r.total + '/100' }
      ].forEach(function (x) { gridOut.appendChild(bi(x, 'span', 'wk-value')); });
      gridOut.setAttribute('data-total', String(r.total));
      if (r.ok) { say(gridMsg, { vi: 'Đúng rồi: 78 ô nitrogen, 21 ô oxygen, 1 ô khí khác. Cứ 100 lít không khí thì có khoảng 78 lít nitrogen và 21 lít oxygen.', en: 'Right: 78 squares nitrogen, 21 oxygen, 1 other. In every 100 litres of air there are about 78 litres of nitrogen and 21 litres of oxygen.' }, 'ok'); ctx.done('grid'); }
      else if (r.total === 0) say(gridMsg, { vi: 'Mỗi ô là 1% thể tích không khí. Chọn một khí rồi bấm +10, +1 để tô. Khí nào cần nhiều ô nhất?', en: 'Each square is 1% of the air by volume. Pick a gas, then press +10 or +1 to colour. Which gas needs the most squares?' });
      else if (c.oxygen > c.nitrogen && c.oxygen > 21) say(gridMsg, { vi: 'Oxygen đang nhiều hơn nitrogen. Trong không khí, khí nhiều nhất là nitrogen, không phải oxygen.', en: 'Oxygen is ahead of nitrogen. In air the gas with the most is nitrogen, not oxygen.' }, 'warn');
      else if (r.total === 100) {
        var parts = [], partsEn = [];
        COMPOSITION.forEach(function (x) {
          var d = r.diff[x.id]; if (!d) return;
          parts.push(x.id === 'other' ? 'khí khác ' + (d > 0 ? 'thừa ' : 'thiếu ') + Math.abs(d) + ' ô' : x.vi + ' ' + (d > 0 ? 'thừa ' : 'thiếu ') + Math.abs(d) + ' ô');
          partsEn.push((x.id === 'other' ? 'other gases' : x.en) + ' ' + Math.abs(d) + (d > 0 ? ' too many' : ' too few'));
        });
        say(gridMsg, { vi: 'Đã đủ 100 ô nhưng chưa đúng: ' + parts.join(', ') + '. Bấm −1 để bớt rồi tô lại.', en: 'All 100 squares are coloured but not right yet: ' + partsEn.join(', ') + '. Press −1 to take some away and try again.' }, 'warn');
      }
      else say(gridMsg, { vi: 'Đã tô ' + r.total + ' ô, còn ' + (100 - r.total) + ' ô trống. Tô tiếp cho đủ 100 ô.', en: r.total + ' squares coloured, ' + (100 - r.total) + ' still empty. Keep going until all 100 are coloured.' });
    }

    wrap.appendChild(jarPane); wrap.appendChild(gridPane);
    function show() {
      jarPane.hidden = st.view !== 'jar'; gridPane.hidden = st.view !== 'grid';
      if (st.view === 'jar') drawJar(); else { stop(); if (st.phase === 'burning') { st.phase = 'ready'; st.t = 0; } drawGrid(); }
    }
    show();
    return { destroy: function () { stop(); } };
  }
  airLab.model = model;

  KL.registerWidget('c6-oxygen-air/air-lab', airLab);
})(typeof window !== 'undefined' ? window : globalThis);
