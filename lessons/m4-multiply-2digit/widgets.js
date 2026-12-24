/* m4-multiply-2digit widgets: "area-grid" = Lưới diện tích (nhân với số có hai chữ số).
 * Pure model: KL.widgets['m4-multiply-2digit/area-grid'].model (no DOM; shared with lesson.js figures).
 * Counted / verified SVG classes:
 *   - Area model: <rect class="area-cell" data-part="tt|to|ot|oo" data-w data-h data-value>
 *   - Column multiplication: <text class="dg" data-row="a|b|p1|p2|res" data-col x y>
 * Uses only real KL APIs (KL.svg.*, KL.ui.*, KL.i18n.node). Only calls ctx.done(id). */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', ORANGE = '#c2410c', GREEN = '#15803d', RED = '#dc2626', PURPLE = '#6d28d9';
  var MIN = 11, MAX = 49;

  function f1(v) { return +(+v).toFixed(1); }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, ' '); }
  function num(x, y, s, size, fill, anchor, cls, extra) {
    return '<text' + (cls ? ' class="' + cls + '"' : '') + (extra || '') + ' x="' + f1(x) + '" y="' + f1(y) +
      '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 22) + '" font-weight="800" fill="' +
      (fill || INK) + '">' + KL.svg.esc(String(s)) + '</text>';
  }

  /** Split a 2-digit number into tens and ones. */
  function decompose(n) {
    var tens = Math.floor(n / 10) * 10;
    var ones = n % 10;
    return { n: n, tens: tens, ones: ones, tensDigit: Math.floor(n / 10) };
  }

  /** Four partial products for a × b (2-digit × 2-digit). */
  function areaParts(a, b) {
    var da = decompose(a), db = decompose(b);
    var tt = da.tens * db.tens;
    var to = da.tens * db.ones;
    var ot = da.ones * db.tens;
    var oo = da.ones * db.ones;
    return {
      a: a, b: b,
      aTens: da.tens, aOnes: da.ones,
      bTens: db.tens, bOnes: db.ones,
      tt: tt, to: to, ot: ot, oo: oo,
      p1: a * db.ones,
      p2: a * db.tens,
      total: a * b
    };
  }

  /** Column multiplication breakdown for any integer a >= 1 and 2-digit b (10..99). */
  function mulSteps(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number' || b < 10 || b > 99 || a < 1) {
      throw new Error('m4-multiply-2digit: mulSteps needs a >= 1 and 2-digit b (' + a + ', ' + b + ')');
    }
    var bOnes = b % 10;
    var bTens = Math.floor(b / 10);
    var p1 = a * bOnes;
    var p2Digits = a * bTens;
    var p2Value = p2Digits * 10;
    var total = a * b;
    var wrongNoShift = p1 + p2Digits;
    return {
      a: a, b: b, bOnes: bOnes, bTens: bTens,
      p1: p1, p2Digits: p2Digits, p2Value: p2Value,
      total: total, wrongNoShift: wrongNoShift
    };
  }

  function round10(n) { return Math.round(n / 10) * 10; }
  function estimate(a, b) { return round10(a) * round10(b); }
  function clamp(n) { return Math.max(MIN, Math.min(MAX, n)); }
  function digitsFromRight(n) { return String(n).split('').reverse().map(Number); }

  /** Proportional 4-part area model SVG (viewBox 400 x H).
   *  Every <rect class="area-cell"> has width strictly proportional to its horizontal factor and height strictly
   *  proportional to its vertical factor. Labels fit cleanly with size >= 22. */
  function areaSvg(a, b, opts) {
    opts = opts || {};
    var p = areaParts(a, b);
    var h = opts.h || 248;
    var x0 = 76, y0 = 42, W = 286, H = 132;
    var wT = f1(W * p.aTens / a), wO = f1(W - wT);
    var hT = f1(H * p.bTens / b), hO = f1(H - hT);
    var s = '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>';

    // Top side labels: aTens and aOnes
    s += num(x0 + wT / 2, y0 - 12, p.aTens, 22, BLUE);
    if (p.aOnes > 0) s += num(x0 + wT + Math.max(wO / 2, 16), y0 - 12, p.aOnes, 22, ORANGE);

    // Left side labels: bTens and bOnes
    s += num(x0 - 14, y0 + hT / 2 + 8, p.bTens, 22, BLUE, 'end');
    if (p.bOnes > 0) s += num(x0 - 14, y0 + hT + Math.max(hO / 2, 14) + 7, p.bOnes, 22, ORANGE, 'end');

    // Four strictly proportional cells
    var cells = [
      { id: 'tt', x: x0,      y: y0,      w: wT, h: hT, dw: p.aTens, dh: p.bTens, val: p.tt, fill: '#dbeafe', stroke: BLUE },
      { id: 'ot', x: x0 + wT, y: y0,      w: wO, h: hT, dw: p.aOnes, dh: p.bTens, val: p.ot, fill: '#fef3c7', stroke: ORANGE },
      { id: 'to', x: x0,      y: y0 + hT, w: wT, h: hO, dw: p.aTens, dh: p.bOnes, val: p.to, fill: '#dcfce7', stroke: GREEN },
      { id: 'oo', x: x0 + wT, y: y0 + hT, w: wO, h: hO, dw: p.aOnes, dh: p.bOnes, val: p.oo, fill: '#f3e8ff', stroke: PURPLE }
    ];
    cells.forEach(function (c) {
      if (c.dw === 0 || c.dh === 0) return;
      var hidden = opts.hidePart === c.id;
      var fill = hidden ? '#fef2f2' : c.fill;
      var stroke = hidden ? RED : c.stroke;
      s += '<rect class="area-cell" data-part="' + c.id + '" data-w="' + c.dw + '" data-h="' + c.dh +
        '" data-value="' + c.val + '" x="' + f1(c.x) + '" y="' + f1(c.y) + '" width="' + f1(c.w) + '" height="' + f1(c.h) +
        '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (hidden ? '3' : '2.5') + '"' +
        (hidden ? ' stroke-dasharray="6 4"' : '') + '/>';
      if (hidden) {
        s += num(c.x + c.w / 2, c.y + c.h / 2 + 9, '?', 26, RED);
      } else {
        var txtW = String(c.val).length * 14 + 14;
        if (c.w >= txtW && c.h >= 32) {
          s += num(c.x + c.w / 2, c.y + c.h / 2 + 8, c.val, 22, c.stroke);
        }
      }
    });

    // Bottom formula chips showing all 4 partial products cleanly at size 22
    var yChip = y0 + H + 34;
    if (opts.showParts !== false) {
      var chip = function (id, val, col) {
        return opts.hidePart === id ? '<tspan fill="' + RED + '">?</tspan>' : '<tspan fill="' + col + '">' + val + '</tspan>';
      };
      s += '<text x="200" y="' + yChip + '" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">' +
        chip('tt', p.tt, BLUE) + ' + ' +
        chip('ot', p.ot, ORANGE) + ' + ' +
        chip('to', p.to, GREEN) + ' + ' +
        chip('oo', p.oo, PURPLE) + '</text>';
    }
    if (opts.showTotal !== false) {
      s += num(200, yChip + 32, a + ' × ' + b + ' = ' + fmt(p.total), 24, PURPLE);
    }
    return s + '</svg>';
  }

  /** Vertical column multiplication SVG string with exact grid x-coordinates.
   *  Every digit carries class="dg" data-row="a|b|p1|p2|res" data-col="<0..k>" so tests verify column alignment.
   *  opts: { xRight, y0, cell, size, showP1, showP2, showRes, hiP2, wrongNoShift, wrongP1, plain }
   *  plain: every digit in the same ink colour (question figures must not point at the wrong row). */
  function columnMulSvg(a, b, opts) {
    opts = opts || {};
    var st = mulSteps(a, b);
    var cell = opts.cell || 34;
    var size = opts.size || 26;
    var y0 = opts.y0 != null ? opts.y0 : 44;
    var p1Shown = opts.wrongP1 != null ? opts.wrongP1 : st.p1;
    var resVal = opts.wrongP1 != null ? (opts.wrongP1 + st.p2Value) : (opts.wrongNoShift ? st.wrongNoShift : st.total);
    var maxCols = Math.max(String(a).length, String(b).length, String(resVal).length, String(st.p2Digits).length + (opts.wrongNoShift ? 0 : 1));
    var xRight = opts.xRight != null ? opts.xRight : Math.round(200 + (maxCols * cell) / 2 - cell / 2);

    function colX(c) { return f1(xRight - c * cell); }

    var yA = y0;
    var yB = y0 + size + 10;
    var yLine1 = yB + 12;
    var yP1 = yLine1 + size + 8;
    var yP2 = yP1 + size + 10;
    var yLine2 = yP2 + 12;
    var yRes = yLine2 + size + 8;

    var leftEdge = xRight - (maxCols - 1) * cell - cell * 0.7;
    var rightEdge = xRight + cell * 0.6;
    var s = '<g class="col-mul" data-a="' + a + '" data-b="' + b + '" data-shift="' + (opts.wrongNoShift ? '0' : '1') + '">';

    if (opts.hiP2) {
      var p2Len = String(st.p2Digits).length;
      var p2Shift = opts.wrongNoShift ? 0 : 1;
      var hx = colX(p2Shift + p2Len - 1) - cell * 0.52;
      var hw = p2Len * cell + 4;
      s += '<rect class="hi-p2" x="' + f1(hx) + '" y="' + f1(yP2 - size + 2) + '" width="' + f1(hw) + '" height="' + f1(size + 10) +
        '" rx="8" fill="' + (opts.wrongNoShift ? '#fee2e2' : '#fef3c7') + '" stroke="' + (opts.wrongNoShift ? RED : ORANGE) + '" stroke-width="3"/>';
    }

    s += num(leftEdge - 6, (yA + yB) / 2 + 2, '×', size, MUTED);

    digitsFromRight(a).forEach(function (d, c) {
      s += num(colX(c), yA, d, size, INK, 'middle', 'dg', ' data-row="a" data-col="' + c + '"');
    });
    digitsFromRight(b).forEach(function (d, c) {
      s += num(colX(c), yB, d, size, INK, 'middle', 'dg', ' data-row="b" data-col="' + c + '"');
    });
    s += '<line x1="' + f1(leftEdge - 14) + '" y1="' + f1(yLine1) + '" x2="' + f1(rightEdge) + '" y2="' + f1(yLine1) + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';

    if (opts.showP1 !== false) {
      digitsFromRight(p1Shown).forEach(function (d, c) {
        s += num(colX(c), yP1, d, size, opts.plain ? INK : BLUE, 'middle', 'dg', ' data-row="p1" data-col="' + c + '"');
      });
    }
    if (opts.showP2 !== false) {
      var shift = opts.wrongNoShift ? 0 : 1;
      digitsFromRight(st.p2Digits).forEach(function (d, i) {
        var c = i + shift;
        s += num(colX(c), yP2, d, size, opts.plain ? INK : (opts.wrongNoShift ? RED : ORANGE), 'middle', 'dg', ' data-row="p2" data-col="' + c + '"');
      });
      if (!opts.wrongNoShift && opts.showShiftArrow) {
        s += '<rect x="' + f1(colX(0) - cell * 0.42) + '" y="' + f1(yP2 - size + 4) + '" width="' + f1(cell * 0.84) + '" height="' + f1(size + 4) +
          '" rx="6" fill="none" stroke="' + MUTED + '" stroke-width="2" stroke-dasharray="4 4"/>';
      }
    }
    if (opts.showRes !== false) {
      s += '<line x1="' + f1(leftEdge - 14) + '" y1="' + f1(yLine2) + '" x2="' + f1(rightEdge) + '" y2="' + f1(yLine2) + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
      digitsFromRight(resVal).forEach(function (d, c) {
        s += num(colX(c), yRes, d, size, opts.plain ? INK : (opts.wrongNoShift ? RED : GREEN), 'middle', 'dg', ' data-row="res" data-col="' + c + '"');
      });
    }
    return s + '</g>';
  }

  var model = {
    MIN: MIN, MAX: MAX,
    decompose: decompose,
    areaParts: areaParts,
    mulSteps: mulSteps,
    round10: round10,
    estimate: estimate,
    clamp: clamp,
    fmt: fmt,
    areaSvg: areaSvg,
    columnMulSvg: columnMulSvg
  };

  function setBi(el, bi) {
    KL.ui.clear(el);
    el.appendChild(KL.i18n.node(bi));
  }

  function areaGridWidget(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    KL.ui.addStyle('m4-multiply-2digit',
      '.mx4-lab .mx4-rows{display:flex;flex-direction:column;gap:.55rem;margin:.6rem 0}' +
      '.mx4-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.45rem}' +
      '.mx4-row .wk-btn{min-width:52px;min-height:46px;font-size:1.05rem;font-weight:800}' +
      '.mx4-val{min-width:6.4rem;text-align:center;font-size:1.15rem;font-weight:900;color:#1e293b}' +
      '.mx4-reset{margin-top:.2rem}' +
      '.mx4-sum{font-size:1.2rem;font-weight:900;color:#6d28d9;text-align:center;margin:.4rem 0}');

    var st = { a: 24, b: 13, done: {} };
    var wrap = h('div.mx4-lab');
    host.appendChild(wrap);

    var svg = S.create(400, 248, { alt: { vi: 'Lưới diện tích bốn phần của phép nhân hai số có hai chữ số', en: 'Four-part area grid for multiplying two two-digit numbers' } });
    var g = S.el('g');
    svg.appendChild(g);
    wrap.appendChild(svg);

    var rows = h('div.mx4-rows');
    var aVal = h('span.mx4-val', { 'data-role': 'val-a' });
    var bVal = h('span.mx4-val', { 'data-role': 'val-b' });

    function mkFactorRow(letter, valEl, onDelta) {
      return h('div.mx4-row', { 'data-role': 'row-' + letter }, [
        h('button.wk-btn', { type: 'button', 'data-role': letter + '-m10', onclick: function () { onDelta(-10); } }, '−10'),
        h('button.wk-btn', { type: 'button', 'data-role': letter + '-m1', onclick: function () { onDelta(-1); } }, '−1'),
        valEl,
        h('button.wk-btn', { type: 'button', 'data-role': letter + '-p1', onclick: function () { onDelta(1); } }, '+1'),
        h('button.wk-btn', { type: 'button', 'data-role': letter + '-p10', onclick: function () { onDelta(10); } }, '+10')
      ]);
    }

    rows.appendChild(mkFactorRow('a', aVal, function (d) { st.a = clamp(st.a + d); draw(); }));
    rows.appendChild(mkFactorRow('b', bVal, function (d) { st.b = clamp(st.b + d); draw(); }));
    var resetBtn = h('button.wk-btn.mx4-reset', { type: 'button', 'data-role': 'reset', onclick: function () { st.a = 24; st.b = 13; draw(); } }, [
      bi({ vi: 'Về 24 × 13', en: 'Reset 24 × 13' })
    ]);
    rows.appendChild(h('div.mx4-row', null, [resetBtn]));
    wrap.appendChild(rows);

    var sumOut = h('div.mx4-sum', { 'data-role': 'sum-out' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(sumOut);
    wrap.appendChild(msg);

    function draw() {
      var p = areaParts(st.a, st.b);
      var inner = areaSvg(st.a, st.b).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
      g.innerHTML = inner;
      setBi(aVal, { vi: 'a = ' + st.a, en: 'a = ' + st.a });
      setBi(bVal, { vi: 'b = ' + st.b, en: 'b = ' + st.b });
      setBi(sumOut, {
        vi: st.a + ' × ' + st.b + ' = ' + st.a + ' × ' + p.bTens + ' + ' + st.a + ' × ' + p.bOnes + ' = ' + p.p2 + ' + ' + p.p1 + ' = ' + fmt(p.total),
        en: st.a + ' × ' + st.b + ' = ' + st.a + ' × ' + p.bTens + ' + ' + st.a + ' × ' + p.bOnes + ' = ' + p.p2 + ' + ' + p.p1 + ' = ' + fmt(p.total)
      });

      if (st.a === 25 && st.b === 14) {
        if (!st.done['t-25-14']) { st.done['t-25-14'] = true; ctx.done('t-25-14'); }
        setBi(msg, { vi: 'Đúng 25 × 14 = 350! Bốn ô là 200 + 50 + 80 + 20 = 350.', en: 'That is 25 × 14 = 350! Four parts: 200 + 50 + 80 + 20 = 350.' });
      } else if (st.a === 34 && st.b === 13) {
        if (!st.done['t-34-13']) { st.done['t-34-13'] = true; ctx.done('t-34-13'); }
        setBi(msg, { vi: 'Đúng 34 × 13 = 442! Tăng a thêm 10 thì tích tăng thêm đúng 10 × 13 = 130.', en: 'That is 34 × 13 = 442! Adding 10 to a adds 10 × 13 = 130 to the product.' });
      } else if (st.a === 24 && st.b === 23) {
        if (!st.done['t-24-23']) { st.done['t-24-23'] = true; ctx.done('t-24-23'); }
        setBi(msg, { vi: 'Đúng 24 × 23 = 552! Tăng b thêm 10 thì tích tăng thêm đúng 24 × 10 = 240.', en: 'That is 24 × 23 = 552! Adding 10 to b adds 24 × 10 = 240 to the product.' });
      } else {
        setBi(msg, {
          vi: 'Tách ' + st.a + ' = ' + p.aTens + ' + ' + p.aOnes + ' và ' + st.b + ' = ' + p.bTens + ' + ' + p.bOnes + ', rồi cộng cả 4 ô.',
          en: 'Split ' + st.a + ' = ' + p.aTens + ' + ' + p.aOnes + ' and ' + st.b + ' = ' + p.bTens + ' + ' + p.bOnes + ', then add all 4 cells.'
        });
      }
    }

    draw();
    return { destroy: function () {} };
  }

  areaGridWidget.model = model;
  KL.registerWidget('m4-multiply-2digit/area-grid', areaGridWidget);
})(typeof window !== 'undefined' ? window : globalThis);
