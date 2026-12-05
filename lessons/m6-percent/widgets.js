/* [Opus] m6-percent widgets.
 *
 * "m6-percent/percent-lab" has two modes, all buttons (no dragging):
 *   - "Lưới trăm ô" (grid): the child sets a percent m (0–100, buttons −10, −1, +1, +10) and a number a.
 *     A 10 × 10 grid shades exactly m cells, row by row. The readout shows m/100 = m% and m% of a = a · m/100
 *     (each cell is a : 100).
 *   - "Giảm giá" (sale): the child picks a list price and a percent off. Bars drawn to scale show the old price,
 *     the new price with the discount cut off, and (button "Tăng lại m%") the new price raised again by m%,
 *     next to a dashed line at the old price, so the child sees it does not come back.
 * Pure model (no DOM) is exposed as KL.widgets['m6-percent/percent-lab'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function num(x) { return typeof x === 'number' && isFinite(x); }
  function isInt(x) { return num(x) && Math.floor(x) === x; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  /** Removes floating-point dust: 0.1 + 0.2 -> 0.3, 80 * 25 / 100 -> 20. */
  function clean(x) { return Math.round(x * 1e9) / 1e9; }

  /** Units of the same kind share a `kind`; `f` is the size in the base unit (m, kg, l). */
  var UNITS = {
    mm: { kind: 'length', f: 0.001 }, cm: { kind: 'length', f: 0.01 }, dm: { kind: 'length', f: 0.1 }, m: { kind: 'length', f: 1 }, km: { kind: 'length', f: 1000 },
    g: { kind: 'mass', f: 0.001 }, kg: { kind: 'mass', f: 1 }, 'tạ': { kind: 'mass', f: 100 }, 'tấn': { kind: 'mass', f: 1000 },
    ml: { kind: 'volume', f: 0.001 }, l: { kind: 'volume', f: 1 }
  };

  var model = {
    WHOLES: [100, 200, 80, 40, 500],
    PRICES: [100000, 150000, 200000, 300000],
    OFFS: [10, 15, 20, 25, 50],
    UNITS: UNITS,
    clean: clean,
    /** Ratio of a to b: the quotient a : b. null when b = 0 (no ratio). */
    ratio: function (a, b) { return num(a) && num(b) && b !== 0 ? clean(a / b) : null; },
    /** Whole numbers a : b in lowest terms, [n, d] with d > 0; null if b = 0 or not whole numbers. */
    simplest: function (a, b) {
      if (!isInt(a) || !isInt(b) || b === 0) return null;
      if (b < 0) { a = -a; b = -b; }
      var g = gcd(a, b) || 1;
      return [a / g, b / g];
    },
    /** value in unit `from` expressed in unit `to`; null if the units are unknown or of different kinds. */
    convert: function (value, from, to) {
      var u = UNITS[from], v = UNITS[to];
      if (!num(value) || !u || !v || u.kind !== v.kind) return null;
      return clean(value * u.f / v.f);
    },
    /** Ratio of a (unit ua) to b (unit ub): b is first changed to unit ua. { a, b, value } or null. */
    ratioUnits: function (a, ua, b, ub) {
      var bb = model.convert(b, ub, ua);
      if (bb == null) return null;
      var value = model.ratio(a, bb);
      return value == null ? null : { a: a, b: bb, value: value };
    },
    /** Percentage of a out of b: a/b · 100 (the number before the % sign). null when b = 0. */
    asPercent: function (a, b) { return num(a) && num(b) && b !== 0 ? clean(a * 100 / b) : null; },
    /** m% of b: b · m/100 (SGK Bài toán 1). */
    percentOf: function (m, b) { return num(m) && num(b) ? clean(b * m / 100) : null; },
    /** The number whose m% is `part`: part : m/100 (SGK Bài toán 2). null when m = 0. */
    whole: function (part, m) { return num(part) && num(m) && m !== 0 ? clean(part * 100 / m) : null; },
    /** m% off a price: { off, now }. */
    discount: function (price, m) {
      var off = model.percentOf(m, price);
      return off == null ? null : { off: off, now: clean(price - off) };
    },
    /** m% on top of a price: { up, now }. */
    increase: function (price, m) {
      var up = model.percentOf(m, price);
      return up == null ? null : { up: up, now: clean(price + up) };
    },
    /** m% off and then m% back on: { off, down, up, final, gap } where gap = price − final (> 0 for 0 < m < 100). */
    downUp: function (price, m) {
      var d = model.discount(price, m);
      if (!d) return null;
      var u = model.increase(d.now, m);
      return { off: d.off, down: d.now, up: u.up, final: u.now, gap: clean(price - u.now) };
    },
    /** How many cells of the 10 × 10 grid are shaded for m%: m rounded, kept in 0..100. */
    gridCells: function (m) { return num(m) ? Math.max(0, Math.min(100, Math.round(m))) : 0; },
    /** SGK style number: groups of three split by a space, decimal comma in Vietnamese, point in English. */
    fmt: function (n, lang) {
      if (!num(n)) return '';
      n = clean(n);
      var neg = n < 0, s = String(Math.abs(n)), parts = s.split('.');
      var int = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
      return (neg ? '−' : '') + int + (parts[1] ? (lang === 'en' ? '.' : ',') + parts[1] : '');
    }
  };

  var BLUE = '#2563eb', DBLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626', ORANGE = '#ea580c', DORANGE = '#c2410c', PURPLE = '#7c3aed';

  function percentLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors, f = model.fmt;
    var st = { mode: 'grid', m: 10, whole: 100, price: 150000, off: 10, raised: false };
    var touchedGrid = false, touchedSale = false;
    KL.ui.addStyle('m6-percent', '.pc-lab .wk-btn.pc-big{min-height:48px;font-size:1rem;padding:.4rem 1rem}' +
      '.pc-pane[hidden]{display:none}.pc-row{display:flex;flex-wrap:wrap;gap:.6rem 1.2rem;align-items:flex-end;margin-top:.6rem}' +
      '.pc-step{display:flex;align-items:center;gap:.35rem}.pc-step .wk-btn{min-width:48px;min-height:48px;font-size:1.05rem}' +
      '.pc-num{min-width:3.4rem;text-align:center;font-weight:800;font-size:1.35rem}');

    var root0 = h('div.pc-lab');
    host.appendChild(root0);

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); } }, typeof o.label === 'string' ? o.label : bi(o.label)));
        });
      }
      draw();
      return { node: h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]), draw: draw };
    }
    function both(vi, en) { return { vi: vi, en: en }; }
    /** A number in both languages (decimal comma / point). */
    function nb(n) { return both(f(n, 'vi'), f(n, 'en')); }

    var modeSeg = seg(both('Chọn việc', 'Mode'), [
      { value: 'grid', label: both('Lưới trăm ô', 'Hundred grid') },
      { value: 'sale', label: both('Giảm giá', 'Discount') }
    ], function () { return st.mode; }, function (v) { st.mode = v; show(); }, 'mode');
    root0.appendChild(h('div.wk-controls', null, [modeSeg.node]));

    /* ---------- GRID pane ---------- */
    var gPane = h('div.pc-pane');
    var gSvg = S.create(400, 240, { alt: both('Lưới 10 × 10 ô, tô số ô bằng số phần trăm', 'A 10 × 10 grid with as many cells shaded as the percent'), maxWidth: 560 });
    var gOut = h('div.wk-readout', { 'data-role': 'grid-out' });
    var gMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'grid-msg' });
    var mVal = h('span.pc-num', { 'data-role': 'm-val', style: 'color:' + DBLUE }, st.m + '%');
    function stepBtn(k) {
      return h('button.wk-btn', { type: 'button', 'data-role': 'm-' + (k > 0 ? 'plus' : 'minus') + Math.abs(k), 'aria-label': (k > 0 ? '+' : '−') + Math.abs(k) + '%',
        onclick: function () { var v = Math.max(0, Math.min(100, st.m + k)); if (v === st.m) return; st.m = v; touchedGrid = true; drawGrid(); } }, (k > 0 ? '+' : '−') + Math.abs(k));
    }
    var wholeSeg = seg(both('Số a', 'Number a'), model.WHOLES.map(function (w) { return { value: w, label: f(w, 'vi') }; }),
      function () { return st.whole; }, function (v) { st.whole = v; touchedGrid = true; drawGrid(); }, 'whole');
    gPane.appendChild(gSvg);
    gPane.appendChild(h('div.pc-row', null, [
      h('div.wk-group', null, [bi(both('Phần trăm m', 'Percent m'), 'span', 'wk-label'), h('div.pc-step', null, [stepBtn(-10), stepBtn(-1), mVal, stepBtn(1), stepBtn(10)])]),
      wholeSeg.node]));
    gPane.appendChild(gOut);
    gPane.appendChild(gMsg);

    function drawGrid() {
      var k = model.gridCells(st.m), X = 14, Y = 15, CELL = 21;
      S.clear(gSvg);
      gSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 240, rx: 16, fill: '#f8fafc' }));
      for (var i = 0; i < 100; i++) {
        var r = Math.floor(i / 10), c = i % 10, on = i < k;
        gSvg.appendChild(el('rect', { x: X + c * CELL, y: Y + r * CELL, width: CELL, height: CELL, fill: on ? '#93c5fd' : '#fff', stroke: on ? BLUE : '#cbd5e1', 'stroke-width': 1.5,
          class: 'pc-cell', 'data-on': on ? '1' : '0' }));
      }
      gSvg.appendChild(el('rect', { x: X, y: Y, width: 10 * CELL, height: 10 * CELL, fill: 'none', stroke: C.ink, 'stroke-width': 2.5 }));
      gSvg.appendChild(el('text', { x: 312, y: 78, 'text-anchor': 'middle', 'font-size': 44, 'font-weight': 800, fill: DBLUE, 'data-role': 'svg-m', text: st.m + '%' }));
      gSvg.appendChild(el('text', { x: 312, y: 140, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 800, fill: DBLUE, text: String(st.m) }));
      gSvg.appendChild(el('line', { x1: 270, y1: 152, x2: 354, y2: 152, stroke: C.ink, 'stroke-width': 3.5, 'stroke-linecap': 'round' }));
      gSvg.appendChild(el('text', { x: 312, y: 184, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 800, fill: C.ink, text: '100' }));
      mVal.textContent = st.m + '%';

      var cellV = model.percentOf(1, st.whole), val = model.percentOf(st.m, st.whole);
      KL.ui.clear(gOut);
      gOut.appendChild(h('span.wk-value', { 'data-role': 'cells' }, bi(both(k + ' ô trong 100 ô: ' + st.m + '/100 = ' + st.m + '%', k + (k === 1 ? ' cell' : ' cells') + ' out of 100: ' + st.m + '/100 = ' + st.m + '%'))));
      gOut.appendChild(h('span.wk-value', { 'data-role': 'cell-value' }, bi(both('Mỗi ô: ' + f(st.whole, 'vi') + ' : 100 = ' + f(cellV, 'vi'), 'One cell: ' + f(st.whole, 'en') + ' ÷ 100 = ' + f(cellV, 'en')))));
      gOut.appendChild(h('span.wk-value', { 'data-role': 'of', style: 'border-left:6px solid ' + GREEN },
        bi(both(st.m + '% của ' + f(st.whole, 'vi') + ' = ' + f(st.whole, 'vi') + ' · ' + st.m + '/100 = ' + f(val, 'vi'), st.m + '% of ' + f(st.whole, 'en') + ' = ' + f(st.whole, 'en') + ' · ' + st.m + '/100 = ' + f(val, 'en')))));
      var msg;
      if (st.m === 0) msg = both('0% là không tô ô nào, nên 0% của số nào cũng bằng 0.', '0% shades no cells, so 0% of any number is 0.');
      else if (st.m === 100) msg = both('100% là tô cả lưới: 100% của ' + f(st.whole, 'vi') + ' chính là ' + f(st.whole, 'vi') + '.', '100% shades the whole grid: 100% of ' + f(st.whole, 'en') + ' is ' + f(st.whole, 'en') + ' itself.');
      else msg = both('Lưới là cả số ' + f(st.whole, 'vi') + ', chia thành 100 ô bằng nhau. ' + st.m + ' ô là ' + st.m + ' · ' + f(cellV, 'vi') + ' = ' + f(val, 'vi') + '. Con thấy không: phải nhân với ' + st.m + '/100, không chia cho ' + st.m + '.',
        'The grid is the whole number ' + f(st.whole, 'en') + ', cut into 100 equal cells. ' + st.m + (st.m === 1 ? ' cell is ' : ' cells are ') + st.m + ' · ' + f(cellV, 'en') + ' = ' + f(val, 'en') + '. See: multiply by ' + st.m + '/100, do not divide by ' + st.m + '.');
      KL.ui.clear(gMsg).appendChild(bi(msg));
      if (touchedGrid && st.m === 25) ctx.done('grid');
      if (touchedGrid && st.m === 25 && st.whole === 80) ctx.done('of');
    }

    /* ---------- SALE pane ---------- */
    var sPane = h('div.pc-pane');
    var SW = 400, SH = 272, BX = 20, BW = 360;
    var sSvg = S.create(SW, SH, { alt: both('Ba thanh vẽ đúng tỉ lệ: giá cũ, giá sau khi giảm, giá sau khi tăng lại', 'Three bars to scale: the old price, the price after the discount, the price after going back up'), maxWidth: 560 });
    var sOut = h('div.wk-readout', { 'data-role': 'sale-out' });
    var sMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'sale-msg' });
    var priceSeg = seg(both('Giá niêm yết (đồng)', 'List price (dong)'), model.PRICES.map(function (p) { return { value: p, label: f(p, 'vi') }; }),
      function () { return st.price; }, function (v) { st.price = v; touchedSale = true; drawSale(); }, 'price');
    var offSeg = seg(both('Giảm', 'Off'), model.OFFS.map(function (m) { return { value: m, label: m + '%' }; }),
      function () { return st.off; }, function (v) { st.off = v; touchedSale = true; drawSale(); }, 'off');
    var raiseBtn = h('button.wk-btn.pc-big', { type: 'button', 'data-role': 'raise', 'aria-pressed': 'false', onclick: function () { st.raised = !st.raised; touchedSale = true; drawSale(); } });
    sPane.appendChild(sSvg);
    sPane.appendChild(h('div.pc-row', null, [priceSeg.node, offSeg.node]));
    sPane.appendChild(h('div.pc-row', null, [raiseBtn]));
    sPane.appendChild(sOut);
    sPane.appendChild(sMsg);

    function label(x, y, vi, en, color) { sSvg.appendChild(S.biText(x, y, both(vi, en), { size: 17, weight: 800, fill: color || C.ink, anchor: 'start', gap: 18 })); }
    function rect(x, y, w, hh, fill, stroke, role, value) {
      sSvg.appendChild(el('rect', { x: +x.toFixed(2), y: y, width: +Math.max(0, w).toFixed(2), height: hh, fill: fill, stroke: stroke, 'stroke-width': 2.5, 'data-role': role, 'data-value': value }));
    }
    function inBar(x, w, y, s, color) {   // a number inside a bar piece, only when it fits
      if (w >= s.length * 10.5 + 10) sSvg.appendChild(el('text', { x: +(x + w / 2).toFixed(2), y: y, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 800, fill: color, text: s }));
    }

    function drawSale() {
      var P = st.price, m = st.off, d = model.discount(P, m), du = model.downUp(P, m), k = BW / P;
      S.clear(sSvg);
      sSvg.appendChild(el('rect', { x: 0, y: 0, width: SW, height: SH, rx: 16, fill: '#f8fafc' }));
      var lineX = BX + BW;
      sSvg.appendChild(el('line', { x1: lineX, y1: 40, x2: lineX, y2: st.raised ? 262 : 178, stroke: RED, 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }));
      // row 1: old price
      label(BX, 22, 'Giá cũ', 'Old price');
      rect(BX, 48, BW, 36, '#e2e8f0', '#64748b', 'bar-old', P);
      inBar(BX, BW, 72, f(P, 'vi'), C.ink);
      // row 2: m% off
      label(BX, 106, 'Giảm ' + m + '%', m + '% off', RED);
      rect(BX, 132, d.now * k, 36, '#dcfce7', GREEN, 'bar-new', d.now);
      rect(BX + d.now * k, 132, d.off * k, 36, '#fee2e2', RED, 'bar-off', d.off);
      inBar(BX, d.now * k, 156, f(d.now, 'vi'), GREEN);
      inBar(BX + d.now * k, d.off * k, 156, '−' + f(d.off, 'vi'), RED);
      // row 3: back up m%
      if (st.raised) {
        label(BX, 190, 'Tăng lại ' + m + '%', 'Back up ' + m + '%', DORANGE);
        rect(BX, 216, du.down * k, 36, '#dcfce7', GREEN, 'bar-down', du.down);
        rect(BX + du.down * k, 216, du.up * k, 36, '#ffedd5', ORANGE, 'bar-up', du.up);
        inBar(BX, du.down * k, 240, f(du.down, 'vi'), GREEN);
        inBar(BX + du.down * k, du.up * k, 240, '+' + f(du.up, 'vi'), DORANGE);
      }
      raiseBtn.setAttribute('aria-pressed', st.raised ? 'true' : 'false');
      KL.ui.clear(raiseBtn).appendChild(bi(st.raised ? both('Ẩn thanh tăng lại', 'Hide the back-up bar') : both('Tăng lại ' + m + '%', 'Back up ' + m + '%')));

      KL.ui.clear(sOut);
      sOut.appendChild(h('span.wk-value', { 'data-role': 'off', style: 'border-left:6px solid ' + RED },
        bi(both('Giảm: ' + m + '% của ' + f(P, 'vi') + ' = ' + f(P, 'vi') + ' · ' + m + '/100 = ' + f(d.off, 'vi') + ' đồng', 'Off: ' + m + '% of ' + f(P, 'en') + ' = ' + f(P, 'en') + ' · ' + m + '/100 = ' + f(d.off, 'en') + ' dong'))));
      sOut.appendChild(h('span.wk-value', { 'data-role': 'now', style: 'border-left:6px solid ' + GREEN },
        bi(both('Giá mới: ' + f(P, 'vi') + ' − ' + f(d.off, 'vi') + ' = ' + f(d.now, 'vi') + ' đồng', 'New price: ' + f(P, 'en') + ' − ' + f(d.off, 'en') + ' = ' + f(d.now, 'en') + ' dong'))));
      if (st.raised) {
        sOut.appendChild(h('span.wk-value', { 'data-role': 'up', style: 'border-left:6px solid ' + ORANGE },
          bi(both('Tăng lại: ' + m + '% của ' + f(du.down, 'vi') + ' = ' + f(du.up, 'vi') + ', được ' + f(du.final, 'vi') + ' đồng', 'Back up: ' + m + '% of ' + f(du.down, 'en') + ' = ' + f(du.up, 'en') + ', giving ' + f(du.final, 'en') + ' dong'))));
        sOut.appendChild(h('span.wk-value', { 'data-role': 'gap', style: 'border-left:6px solid ' + PURPLE },
          bi(both('Thấp hơn giá cũ ' + f(du.gap, 'vi') + ' đồng', f(du.gap, 'en') + ' dong below the old price'))));
      }
      var msg = st.raised
        ? both('Lần tăng tính ' + m + '% của ' + f(du.down, 'vi') + ', số nhỏ hơn giá cũ, nên chỉ thêm ' + f(du.up, 'vi') + ' đồng, ít hơn ' + f(d.off, 'vi') + ' đồng đã giảm. Thanh cam không chạm vạch đỏ.',
          'The rise is ' + m + '% of ' + f(du.down, 'en') + ', a smaller number than the old price, so it adds only ' + f(du.up, 'en') + ' dong, less than the ' + f(d.off, 'en') + ' dong taken off. The orange bar does not reach the red line.')
        : both('Phần đỏ là ' + m + '% của giá cũ. Bấm “Tăng lại ' + m + '%” xem giá có về vạch đỏ không.', 'The red part is ' + m + '% of the old price. Press “Back up ' + m + '%” to see if the price gets back to the red line.');
      KL.ui.clear(sMsg).appendChild(bi(msg));
      if (touchedSale && P === 100000 && m === 20) ctx.done('sale');
      if (touchedSale && st.raised && m === 20) ctx.done('back');
    }

    root0.appendChild(gPane);
    root0.appendChild(sPane);
    function show() { gPane.hidden = st.mode !== 'grid'; sPane.hidden = st.mode !== 'sale'; if (st.mode === 'grid') drawGrid(); else drawSale(); }
    show();
    return { destroy: function () {} };
  }
  percentLab.model = model;

  KL.registerWidget('m6-percent/percent-lab', percentLab);
})(typeof window !== 'undefined' ? window : globalThis);
