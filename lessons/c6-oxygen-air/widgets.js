/* [Opus] c6-oxygen-air widgets: "air-lab" = (1) a candle under an upturned glass standing in a basin of limewater
 * (the KHTN 6 Bai 11 experiment): pick the glass size, predict before covering, watch the water rise about 1/5 and the candle go out;
 * (2) a 100-square grid: colour 78 squares nitrogen, 21 oxygen, 1 "other gases" (each square = 1% of the air by volume).
 * Pure model: KL.widgets['c6-oxygen-air/air-lab'].model (no DOM). Its drawing helpers jarSvg / gridSvg / pieSvg return SVG
 * strings, so lesson.js draws its pictures with exactly the same jar, grid and pie as the lab.
 * Counting classes for tests: <rect class="cell nitrogen|oxygen|other|empty">, <path class="slice nitrogen|oxygen|other" data-percent>,
 * <rect class="jar-water" data-rise> (the water that rose inside the glass), <path class="flame">, <path class="smoke">,
 * <path class="mark"> (the 4 lines that split the glass into 5 equal parts).
 * The burning time is a SIMPLE ESTIMATE: proportional to the volume of air in the glass, BURN_K = 0.06 s per ml
 * (250 ml -> 15 s, 500 ml -> 30 s, 1000 ml -> 60 s) for one small candle. The widget says so on screen.
 * Prediction rule: only the FIRST guess of a case counts. A case of task "burn" is a glass size, a case of task "sizes" is an
 * unordered pair of sizes (250 then 500 is the same pair as 500 then 250). A miss locks the case until a NEW case is right at the
 * first guess; when no new case is left everything opens again. A wrong guess counts from the moment the glass goes down.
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
  var RISE = 1 / 5;             // the water rises about 1/5 of the glass in this simple model
  var SIZES = [250, 500, 1000]; // glass sizes in the lab, ml

  function f1(v) { return +v.toFixed(1); }

  var model = {
    COMPOSITION: COMPOSITION, GASES: GASES, BURN_K: BURN_K, RISE: RISE, SIZES: SIZES, FILL: FILL, EDGE: EDGE,
    /** One name for a pair of glass sizes, the same both ways: '250-500'. */
    pairKey: function (a, b) { return Math.min(a, b) + '-' + Math.max(a, b); },
    /** Air by volume: nitrogen 78, oxygen 21, other 1. A fresh copy; the percents add up to 100. */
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
    // sizeSt[size] and pairSt['250-500']: undefined = not tried yet, 'ok' = right at the first guess, 'miss' = locked, 'open' = may be tried again
    var st = {
      view: 'jar', size: 500, t: 0, phase: 'ready', runs: [],
      counts: model.emptyCounts(), gas: 'nitrogen',
      predRise: null, predTime: null,
      sizeSt: {}, pairSt: {}, wins: [], done: {},
      lastRunSize: null, run: null, needPredictWarn: false
    };
    var RISE_WORD = { none: { vi: 'nước không dâng', en: 'no rise' }, fifth: { vi: 'nước dâng khoảng 1/5 cốc', en: 'a rise of about 1/5' }, full: { vi: 'nước dâng gần đầy cốc', en: 'a nearly full glass' } };
    var TIME_WORD = { shorter: { vi: 'nến cháy ngắn hơn cốc trước', en: 'a shorter time than the last glass' }, same: { vi: 'nến cháy lâu như cốc trước', en: 'the same time as the last glass' }, longer: { vi: 'nến cháy lâu hơn cốc trước', en: 'a longer time than the last glass' } };
    var PAIRS = [];
    SIZES.forEach(function (a, i) { SIZES.slice(i + 1).forEach(function (b) { PAIRS.push(model.pairKey(a, b)); }); });
    var timer = null;
    KL.ui.addStyle('c6-oxygen-air', '.ox6-lab .wk-seg button{min-height:46px}.ox6-pane[hidden]{display:none}' +
      '.ox6-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}.ox6-row .wk-btn{min-height:48px;min-width:56px;font-size:1rem}' +
      '.ox6-row .wk-btn:disabled{opacity:.35;cursor:not-allowed}.ox6-dot{display:inline-block;width:14px;height:14px;border-radius:4px;margin-right:.3rem;vertical-align:-2px}' +
      '.ox6-ok{background:#dcfce7!important}.ox6-warn{background:#fef3c7!important}.ox6-runs{margin:.4rem 0 0;padding-left:1.2rem}');
    var wrap = h('div.ox6-lab');
    host.appendChild(wrap);

    /* the buttons are drawn again after each press: keep the keyboard on the same one */
    function focusOn(box, value) {
      var b = Array.prototype.filter.call(box.children, function (x) { return x.getAttribute('data-value') === String(value); })[0];
      if (b && b.focus) b.focus({ preventScroll: true });
    }
    function seg(label, role, options, get, set) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); focusOn(box, o.value); } }, o.dot ? [h('span.ox6-dot', { style: 'background:' + FILL[o.value] }), bi(o.label)] : bi(o.label)));
        });
      }
      draw();
      var gWrap = h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
      gWrap._redraw = draw;
      return gWrap;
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
    var jarSvgEl = S.create(400, 318, { alt: { vi: 'Cây nến trên giá đỡ trong chậu nước vôi trong, có thể úp cốc thuỷ tinh lên', en: 'A candle on a stand in a basin of limewater; a glass can be put over it' } });
    var jarOut = h('div.wk-readout', { 'data-role': 'jar-out' });
    var jarMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'jar-msg' });
    var runList = h('ol.ox6-runs', { 'data-role': 'runs' });

    var sizeSeg = seg({ vi: 'Cỡ cốc', en: 'Glass size' }, 'size', SIZES.map(function (v) { return { value: v, label: { vi: v + ' ml', en: v + ' ml' } }; }),
      function () { return st.size; }, function (v) {
        stop(); st.size = v; st.t = 0; st.phase = 'ready'; st.predRise = null; st.predTime = null; st.needPredictWarn = false;
        predRiseSeg._redraw(); predTimeSeg._redraw(); drawJar();
      });

    var predRiseSeg = seg({ vi: 'Đoán mực nước dâng', en: 'Predict water rise' }, 'pred-rise', [
      { value: 'none', label: { vi: 'Không dâng', en: 'No rise' } },
      { value: 'fifth', label: { vi: 'Khoảng 1/5 cốc', en: 'About 1/5' } },
      { value: 'full', label: { vi: 'Gần đầy cốc', en: 'Nearly full' } }
    ], function () { return st.predRise; }, function (v) {
      if (st.phase !== 'ready') return;
      st.predRise = v; st.needPredictWarn = false; drawJar();
    });

    var predTimeSeg = seg({ vi: 'So với cốc trước, nến cháy', en: 'Compared with last glass' }, 'pred-time', [
      { value: 'shorter', label: { vi: 'Ngắn hơn', en: 'Shorter' } },
      { value: 'same', label: { vi: 'Như nhau', en: 'Same time' } },
      { value: 'longer', label: { vi: 'Lâu hơn', en: 'Longer' } }
    ], function () { return st.predTime; }, function (v) {
      if (st.phase !== 'ready') return;
      st.predTime = v; st.needPredictWarn = false; drawJar();
    });

    var bCover = btn('cover', { vi: 'Úp cốc lên nến', en: 'Cover the candle' }, function () { start(); if (st.phase !== 'ready') bReset.focus({ preventScroll: true }); });
    var bReset = btn('reset', { vi: 'Làm lại', en: 'Start again' }, function () {
      stop(); st.t = 0; st.phase = 'ready'; st.predRise = null; st.predTime = null; st.needPredictWarn = false;
      predRiseSeg._redraw(); predTimeSeg._redraw(); drawJar(); bCover.focus({ preventScroll: true });
    });

    jarPane.appendChild(h('div.wk-controls', null, [sizeSeg, predRiseSeg, predTimeSeg]));
    jarPane.appendChild(jarSvgEl);
    jarPane.appendChild(h('div.ox6-row', null, [bCover, bReset]));
    jarPane.appendChild(jarOut); jarPane.appendChild(jarMsg); jarPane.appendChild(runList);
    jarPane.appendChild(bi({ vi: 'Mô hình đơn giản: thời gian cháy tính theo thể tích cốc, 0,06 giây cho mỗi ml. Nến và cốc thật cho kết quả khác nhau. Thí nghiệm có lửa: chỉ làm cùng bố mẹ hoặc thầy cô.',
      en: 'Simple model: burning time follows the glass volume, 0.06 s per ml. Real candles and glasses vary. This uses fire: only do it with a parent or teacher.' }, 'p', 'muted'));

    function needsTimePred() { return st.lastRunSize !== null && st.lastRunSize !== st.size; }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function start() {
      if (st.phase !== 'ready') return;
      if (!st.predRise || (needsTimePred() && !st.predTime)) {
        st.needPredictWarn = true;
        drawJar();
        return;
      }
      st.needPredictWarn = false;
      st.phase = 'burning'; st.t = 0;
      // the guess is fixed now: a wrong one is noted at once, so stopping the candle half-way does not give a second first guess
      var pair = needsTimePred() ? model.pairKey(st.lastRunSize, st.size) : null, dir = pair ? (st.size > st.lastRunSize ? 'longer' : 'shorter') : null;
      st.run = { size: st.size, pair: pair, dir: dir, rise: st.predRise, time: pair ? st.predTime : null, burn: model.burnSeconds(st.size),
        riseOk: st.predRise === 'fifth', timeOk: !pair || st.predTime === dir, sizeWas: st.sizeSt[st.size], pairWas: pair ? st.pairSt[pair] : null };
      if (!st.run.riseOk && st.run.sizeWas !== 'ok') st.sizeSt[st.size] = 'miss';
      if (pair && !st.run.timeOk && st.run.pairWas !== 'ok') st.pairSt[pair] = 'miss';
      if (S.reducedMotion && S.reducedMotion()) { st.t = model.burnSeconds(st.size); finish(); return; }
      drawJar();
      timer = setInterval(function () {   // 1 simulated second every 0.1 s
        st.t += 1;
        if (!model.candleState(st.size, st.t).lit) finish(); else drawJar();
      }, 100);
    }
    /** A right first guess on a case not used up yet counts, and it opens the missed cases. */
    function settle(map, keys, key, was, ok) {
      if (!ok || was === 'ok' || was === 'miss') return false;
      map[key] = 'ok';
      keys.forEach(function (k) { if (map[k] === 'miss') map[k] = 'open'; });
      return true;
    }
    /** No case left to try: all open again. */
    function reopen(map, keys) {
      if (keys.some(function (k) { return map[k] === undefined || map[k] === 'open'; })) return false;
      keys.forEach(function (k) { delete map[k]; });
      return true;
    }
    function finish() {
      stop(); st.phase = 'out';
      var r = st.run;
      if (!st.done.burn) {
        r.sizeCounted = settle(st.sizeSt, SIZES, r.size, r.sizeWas, r.riseOk);
        if (r.sizeCounted && !SIZES.some(function (k) { return st.sizeSt[k] === 'miss' || st.sizeSt[k] === 'open'; })) st.done.burn = true;
        else r.sizesReopened = reopen(st.sizeSt, SIZES);
      }
      if (r.pair && !st.done.sizes) {
        r.pairCounted = settle(st.pairSt, PAIRS, r.pair, r.pairWas, r.timeOk);
        if (r.pairCounted) {
          if (st.wins.some(function (w) { return w.pair !== r.pair && w.dir !== r.dir; })) st.done.sizes = true;
          st.wins.push({ pair: r.pair, dir: r.dir });
        }
        if (!st.done.sizes) r.pairsReopened = reopen(st.pairSt, PAIRS);
      }
      r.sizesOpen = SIZES.filter(function (k) { return st.sizeSt[k] === 'open'; });
      r.burnDone = !!st.done.burn; r.sizesDone = !!st.done.sizes;
      st.runs.push(r);
      st.lastRunSize = st.size;
      drawJar();
      if (st.done.burn) ctx.done('burn');
      if (st.done.sizes) ctx.done('sizes');
    }

    /** What the message says after a run: was each guess right, what happened, what to do next. */
    function verdict(r) {
      var vi = [], en = [], ok = r.riseOk && r.timeOk;
      if (ok) { vi.push('Dự đoán của con đúng.'); en.push('Your prediction is right.'); }
      if (!r.riseOk) { vi.push('Con đoán ' + RISE_WORD[r.rise].vi + ', kết quả là ' + RISE_WORD.fifth.vi + '.'); en.push('You predicted ' + RISE_WORD[r.rise].en + '; the result is ' + RISE_WORD.fifth.en + '.'); }
      if (!r.timeOk) { vi.push('Con đoán ' + TIME_WORD[r.time].vi + ', kết quả là ' + TIME_WORD[r.dir].vi + '.'); en.push('You predicted ' + TIME_WORD[r.time].en + '; the result is ' + TIME_WORD[r.dir].en + '.'); }
      vi.push('Nến tắt sau khoảng ' + r.burn + ' giây, dù trong cốc vẫn còn nhiều oxygen. Nước dâng khoảng 1/5 cốc (khoảng ' + model.riseMl(r.size) + ' ml).');
      en.push('The candle went out after about ' + r.burn + ' s, though there is still plenty of oxygen in the glass. Water rose about 1/5 of the glass (about ' + model.riseMl(r.size) + ' ml).');
      var lockedSize = !r.burnDone && !r.sizeCounted && r.sizeWas !== 'ok', lockedPair = r.pair && !r.sizesDone && !r.pairCounted && r.pairWas !== 'ok';
      if (r.sizesReopened) { vi.push('Con được thử lại tất cả các cỡ cốc.'); en.push('You can try every glass size again.'); }
      else if (lockedSize) { vi.push('Cỡ ' + r.size + ' ml đang khoá: con đoán đúng một cỡ cốc mới rồi hãy quay lại.'); en.push('The ' + r.size + ' ml glass is locked: get a new size right, then come back.'); }
      else if (!r.burnDone && r.sizesOpen.length) { vi.push('Bây giờ con quay lại cỡ đã đoán sai: ' + r.sizesOpen.join(' ml, ') + ' ml.'); en.push('Now go back to the size you missed: ' + r.sizesOpen.join(' ml, ') + ' ml.'); }
      else if (!r.burnDone) { vi.push('Con thử một cỡ cốc mới nhé.'); en.push('Try a new glass size.'); }
      if (r.pairsReopened) { vi.push('Con được thử lại tất cả các cặp cỡ cốc.'); en.push('You can try every pair of sizes again.'); }
      else if (lockedPair) { vi.push('Cặp ' + r.pair.replace('-', ' và ') + ' ml đang khoá: con đoán đúng một cặp mới rồi hãy quay lại.'); en.push('The pair ' + r.pair.replace('-', ' and ') + ' ml is locked: get a new pair right, then come back.'); }
      return { vi: vi.join(' '), en: en.join(' '), ok: ok };
    }

    function drawJar() {
      var c = model.candleState(st.size, st.t), k = Math.cbrt(st.size / 500), covered = st.phase !== 'ready';
      predTimeSeg.hidden = !needsTimePred();
      S.clear(jarSvgEl);
      jarSvgEl.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 318, rx: 12, fill: '#f8fafc' }));
      jarSvgEl.appendChild(g(jarSvg(200, 214, { k: k, covered: covered, lit: st.phase !== 'out', rise: covered ? c.rise : 0, marks: covered })));
      if (st.phase === 'out') {
        var y5 = f1(214 - 150 * k / 5);
        jarSvgEl.appendChild(g('<path d="M' + (200 + 40 * k + 8) + ',' + y5 + ' L314,' + y5 + '" stroke="#2563eb" stroke-width="3"/>' +
          '<text x="' + 322 + '" y="' + (y5 + 9) + '" font-size="26" font-weight="800" fill="#1d4ed8">1/5</text>' +
          '<g class="bi-svg"><text class="vi" x="200" y="284" text-anchor="middle" font-size="23" font-weight="800" fill="#1d4ed8">nước dâng khoảng 1/5 cốc</text>' +
          '<text class="en" x="200" y="308" text-anchor="middle" font-size="18" font-weight="600" fill="#64748b">water up about 1/5 of the glass</text></g>'));
      }
      bCover.disabled = st.phase !== 'ready'; bReset.disabled = st.phase === 'ready';
      KL.ui.clear(jarOut);
      var vals = [{ vi: 'Cốc: ' + st.size + ' ml không khí', en: 'Glass: ' + st.size + ' ml of air' }];
      vals.push({ vi: 'Thời gian: ' + c.t + ' giây', en: 'Time: ' + c.t + ' s' });
      vals.forEach(function (x) { jarOut.appendChild(bi(x, 'span', 'wk-value')); });
      jarOut.setAttribute('data-phase', st.phase);

      if (st.phase === 'ready') {
        if (st.needPredictWarn) {
          say(jarMsg, { vi: 'Hãy chọn dự đoán trước rồi mới bấm “Úp cốc lên nến”.', en: 'Choose your prediction first, then press “Cover the candle”.' }, 'warn');
        } else if (needsTimePred()) {
          say(jarMsg, { vi: 'Con đổi từ cốc ' + st.lastRunSize + ' ml sang cốc ' + st.size + ' ml. Con đoán mực nước và thời gian cháy trước khi úp cốc.',
            en: 'You changed from the ' + st.lastRunSize + ' ml glass to the ' + st.size + ' ml glass. Predict the water rise and burning time before covering.' });
        } else {
          say(jarMsg, { vi: 'Chọn cỡ cốc và đoán mực nước dâng trước khi bấm “Úp cốc lên nến”.', en: 'Pick a glass size and predict the water rise before pressing “Cover the candle”.' });
        }
      } else if (st.phase === 'burning') {
        say(jarMsg, { vi: 'Nến đang cháy trong cốc. Con nhìn mực nước và đồng hồ.', en: 'The candle is burning under the glass. Watch the water and the clock.' });
      } else {
        var v = verdict(st.run);
        say(jarMsg, { vi: v.vi, en: v.en }, v.ok ? 'ok' : 'warn');
      }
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
      if (r.ok) { say(gridMsg, { vi: 'Đúng rồi: 78 ô nitrogen, 21 ô oxygen và 1 ô các khí khác.', en: 'Right: 78 squares of nitrogen, 21 of oxygen and 1 of other gases.' }, 'ok'); ctx.done('grid'); }
      else if (r.total === 0) say(gridMsg, { vi: 'Mỗi ô là 1% thể tích không khí. Chọn một khí rồi bấm +10, +1 để tô cho đủ 100 ô.', en: 'Each square is 1% of the air by volume. Pick a gas, then press +10 or +1 to colour all 100 squares.' });
      else if (c.oxygen > c.nitrogen && c.oxygen > 21) say(gridMsg, { vi: 'Oxygen đang nhiều hơn nitrogen. Trong không khí, khí nhiều nhất là nitrogen, không phải oxygen.', en: 'Oxygen is ahead of nitrogen. In air the gas with the most is nitrogen, not oxygen.' }, 'warn');
      else if (r.total === 100) {
        var parts = [], partsEn = [];
        COMPOSITION.forEach(function (x) {
          var d = r.diff[x.id]; if (!d) return;
          parts.push((x.id === 'other' ? 'khí khác' : x.vi) + (d > 0 ? ' hơi nhiều' : ' hơi ít'));
          partsEn.push((x.id === 'other' ? 'other gases' : x.en) + (d > 0 ? ' too high' : ' too low'));
        });
        say(gridMsg, { vi: 'Đã đủ 100 ô nhưng tỉ lệ chưa khớp: ' + parts.join(', ') + '. Bấm −1 để điều chỉnh lại.', en: 'All 100 squares are coloured, but the shares are off: ' + partsEn.join(', ') + '. Press −1 to adjust.' }, 'warn');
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
