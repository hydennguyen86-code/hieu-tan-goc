/* [Qoder-dot10] m7-real widgets (Toán 7 KNTT, Bài 5–7 Chương II: số thực).
 *
 * "m7-real/real-lab" — three benches in one widget:
 *   - May chia (divide): 5 : 18, 1 : 9, 7 : 22, 3 : 4, 3 : 7, 1 : 2 worked ONE digit per tap. The child
 *     watches the remainder either die at 0 (hữu hạn) or come back (tuần hoàn). A remainder that returns
 *     forces every later digit to return, so the cycle is not a guess.
 *   - Kim can (sqrt): a square of area n. First the two WHOLE sides that squeeze it (4² = 16 < 20 < 25 = 5²
 *     ⇒ 4 < √20 < 5), then "Siết khoảng" halves the interval. Every point on the mini axis is placed by
 *     the formula (v - a) / (b - a), never by eye.
 *   - Tron (round): a zoomed axis between the two candidate multiples, the point at its exact position,
 *     and the rule read off the digit just after the rounding place (>= 5 goes up).
 * Every instruction is HTML (wk-label / wk-value / wk-msg). The SVG only carries short numbers and labels,
 * all at font size >= 28 in a 520-wide frame, so nothing gets small on a phone.
 * Pure model (no DOM) is exposed as KL.widgets['m7-real/real-lab'].model for unit tests.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* ---------- helpers ---------- */
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function isInt(n) { return typeof n === 'number' && isFinite(n) && Math.floor(n) === n; }
  /** Group thousands with a thin space: 12591,27 -> 12 591,27 (app rule: vi comma decimal, space groups). */
  function group(s) {
    var m = /^([−-]?)(\d+)([.,])(.*)$/.exec(s);
    if (!m) { var m2 = /^([−-]?)(\d+)$/.exec(s); if (!m2) return s; return m2[1] + m2[2].replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
    return m[1] + m[2].replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + m[3] + m[4];
  }
  /** All decimal digits of |value| with the point removed, plus the index of the point.
   *  toFixed(12) is exact enough for grade-7 values and kills the 0.1 + 0.2 wobble. */
  function digitString(value) {
    var s = Math.abs(value).toFixed(12);
    var dot = s.indexOf('.');
    if (dot < 0) { dot = s.length; s += '.'; }
    return { digits: s.slice(0, dot) + s.slice(dot + 1), dot: dot };
  }
  function charAt(str, i) { return i >= 0 && i < str.length ? +str.charAt(i) : 0; }

  var PLACES = {
    thousands: { dec: -3, vi: 'hàng nghìn', en: 'thousands', prec: 500 },
    hundreds: { dec: -2, vi: 'hàng trăm', en: 'hundreds', prec: 50 },
    tens: { dec: -1, vi: 'hàng chục', en: 'tens', prec: 5 },
    ones: { dec: 0, vi: 'hàng đơn vị', en: 'ones', prec: 0.5 },
    tenths: { dec: 1, vi: 'hàng phần mười', en: 'tenths', prec: 0.05 },
    hundredths: { dec: 2, vi: 'hàng phần trăm', en: 'hundredths', prec: 0.005 },
    thousandths: { dec: 3, vi: 'hàng phần nghìn', en: 'thousandths', prec: 0.0005 },
    tenThousandths: { dec: 4, vi: 'hàng phần chục nghìn', en: 'ten-thousandths', prec: 0.00005 }
  };

  /* ---------- pure model ---------- */
  var model = {
    PLACES: PLACES,
    PLACE_IDS: ['thousands', 'hundreds', 'tens', 'ones', 'tenths', 'hundredths', 'thousandths', 'tenThousandths'],
    gcd: gcd,

    /** p/q in lowest terms, denominator positive. */
    reduce: function (p, q) {
      var g = gcd(p, q) || 1, n = p / g, d = q / g;
      if (d < 0) { n = -n; d = -d; }
      return { n: n, d: d };
    },

    /** Work p : q digit by digit: quotient digits, where the cycle starts, and the remainder after
     *  each step (so the child can see WHICH remainder came back). */
    longDivision: function (p, q, maxSteps) {
      if (!q) return { error: 'zero denominator' };
      maxSteps = Math.max(0, Math.min(maxSteps == null ? 40 : maxSteps, 60));
      var f = model.reduce(p, q), num = Math.abs(f.n), den = f.d;
      var intPart = Math.floor(num / den), rem = num % den;
      var digits = [], residues = [rem], seen = {}, repeatStart = -1, repeatLen = 0;
      while (rem !== 0 && digits.length < maxSteps) {
        if (Object.prototype.hasOwnProperty.call(seen, rem)) {
          repeatStart = seen[rem]; repeatLen = digits.length - repeatStart; break;
        }
        seen[rem] = digits.length;
        rem *= 10;
        digits.push(Math.floor(rem / den));
        rem = rem % den;
        residues.push(rem);
      }
      var terminating = rem === 0;
      return {
        sign: f.n < 0 ? -1 : 1, intPart: intPart, digits: digits,
        repeatStart: terminating ? -1 : repeatStart, repeatLen: terminating ? 0 : repeatLen,
        terminating: terminating, residue: rem,
        period: terminating || repeatStart < 0 ? null : digits.slice(repeatStart).join(''),
        residues: residues, denominator: den
      };
    },

    /** A reduced fraction with a positive denominator becomes a FINITE decimal exactly when its
     *  denominator has no prime factor but 2 and 5 (SGK t7a PDF 029 = print 28, "Em có biết?"). */
    primeFactors: function (d) {
      d = Math.abs(Math.round(d)); var out = [], k = 2;
      while (d > 1) { while (d % k === 0) { out.push(k); d /= k; } k++; }
      return out;
    },
    isTerminating: function (p, q) {
      if (!q) return false;
      var f = model.primeFactors(model.reduce(p, q).d);
      return f.every(function (x) { return x === 2 || x === 5; });
    },

    /** "0,2(7)" / "0,75" / "−0,3(18)". Digits identical in both languages, only the separators differ. */
    formatDecimal: function (p, q, maxDigits) {
      var d = model.longDivision(p, q, Math.max(4, (maxDigits == null ? 12 : maxDigits) + 12));
      if (d.error) return { vi: '—', en: '—', kind: 'bad' };
      var minus = d.sign < 0 && (d.intPart !== 0 || d.digits.length > 0);
      var head = String(d.intPart), out, kind;
      if (d.terminating) {
        out = head + (d.digits.length ? ',' + d.digits.join('') : '');
        kind = 'finite';
      } else if (d.period != null) {
        if (maxDigits != null && d.digits.length > maxDigits) out = head + ',' + d.digits.slice(0, maxDigits).join('') + '…';
        else out = head + ',' + d.digits.slice(0, d.repeatStart).join('') + '(' + d.period + ')';
        kind = 'repeating';
      } else {
        out = head + ',' + d.digits.join('') + '…';
        kind = 'open';
      }
      return { vi: (minus ? '−' : '') + out, en: (minus ? '−' : '') + out.replace(',', '.'), kind: kind };
    },

    /* ---------- square roots ---------- */

    /** floor(sqrt(n)); the float guess is corrected by squaring back, so no rounding artefact survives. */
    sqrtFloor: function (n) {
      if (n < 0) return NaN;
      var k = Math.max(0, Math.floor(Math.sqrt(n)));
      while ((k + 1) * (k + 1) <= n) k++;
      while (k * k > n) k--;
      return k;
    },
    isPerfectSquare: function (n) {
      if (!isInt(n) || n < 0) return false;
      var k = Math.round(Math.sqrt(n));
      return k * k === n;
    },
    /** THE function the drill set calls: the two consecutive natural numbers holding sqrt(n).
     *  sqrtBetween(20) -> {lo:4, hi:5, exact:false}, because 4*4 = 16 < 20 < 25 = 5*5.
     *  For a perfect square the two bounds collapse onto the exact root: sqrtBetween(9) -> {lo:3, hi:3, exact:true}. */
    sqrtBetween: function (n) {
      if (!(n >= 0)) return { lo: NaN, hi: NaN, exact: false, error: 'negative' };
      var lo = model.sqrtFloor(n), perfect = lo * lo === n, hi = perfect ? lo : lo + 1;
      return { lo: lo, hi: hi, exact: perfect, loSq: lo * lo, hiSq: hi * hi };
    },
    sqrtOf: function (n) { return Math.sqrt(n); },

    /** Squeeze sqrt(a) by halving the interval `steps` times, keeping lo² <= a < hi².
     *  Integer arithmetic on a 10^steps scale so 1.4 * 1.4 = 1.9599999999999997 cannot flip a comparison.
     *  steps is capped at 6: beyond that n * 10^(2*steps) leaves the exact-integer range of a double. */
    bisectSqrt: function (a, steps) {
      steps = Math.max(0, Math.min(steps || 0, 6));
      var scale = Math.pow(10, steps), A = Math.round(a * scale * scale);
      var lo = model.sqrtFloor(A), hi = lo * lo === A ? lo : lo + 1;
      return {
        lo: lo / scale, hi: hi / scale, exact: lo * lo === A, steps: steps,
        loSq: lo / scale * (lo / scale), hiSq: hi / scale * (hi / scale),
        width: (hi - lo) / scale, value: Math.sqrt(a)
      };
    },

    /* ---------- rounding ---------- */

    /** Which place gives the requested precision? The SGK table (t7a PDF 028 = print 27) is always
     *  "half a unit of the rounding place". */
    placeForPrecision: function (d) {
      var hit = null;
      model.PLACE_IDS.forEach(function (id) { if (Math.abs(PLACES[id].prec - d) < 1e-12) hit = id; });
      return hit;
    },
    /** SGK phrases rounding two ways: "đến chữ số thập phân thứ n" and "với độ chính xác d".
     *  roundDigits(3.14159, 3) -> 3,142 (t7a PDF 029 = print 28, Bai tap 2.5a). */
    DIGIT_PLACES: { '-3': 'thousands', '-2': 'hundreds', '-1': 'tens', 0: 'ones', 1: 'tenths', 2: 'hundredths', 3: 'thousandths', 4: 'tenThousandths' },
    roundDigits: function (value, n) {
      var id = model.DIGIT_PLACES[String(n)];
      return id ? model.roundInfo(value, id) : null;
    },
    /** The whole rounding: the digit kept, the digit looked at, the rule, the answer, and the two
     *  multiples the value sits between (left < right on the line, even for negatives). */
    roundInfo: function (value, placeId) {
      var P = PLACES[placeId];
      if (!P) return null;
      var ds = digitString(value), pos;
      if (P.dec >= 1) pos = ds.dot + P.dec - 1; else pos = ds.dot - 1 + P.dec;
      var digitAt = charAt(ds.digits, pos), digitAfter = charAt(ds.digits, pos + 1);
      var up = digitAfter >= 5;
      var head = ds.digits.slice(0, pos + 1);
      var base = head.length ? parseInt(head, 10) : 0;
      var factor = Math.pow(10, P.dec), mag = (base + (up ? 1 : 0)) / factor;
      var lowerAbs = base / factor, upperAbs = (base + 1) / factor;
      var neg = value < 0;
      return {
        place: placeId, placeVi: P.vi, placeEn: P.en, dec: P.dec, precision: P.prec,
        digitAt: digitAt, digitAfter: digitAfter, up: up, rule: up ? 'up' : 'keep',
        result: neg ? -mag : mag,
        left: neg ? -upperAbs : lowerAbs,
        right: neg ? -lowerAbs : upperAbs
      };
    },
    roundTo: function (value, placeId) {
      var r = model.roundInfo(value, placeId);
      return r ? r.result : NaN;
    },
    /** Round both factors to the ones place first, then multiply (SGK t7a PDF 029 = print 28, Vận dụng). */
    estimateProduct: function (a, b) {
      var ra = model.roundTo(a, 'ones'), rb = model.roundTo(b, 'ones'), exact = a * b;
      return { aRound: ra, bRound: rb, estimate: ra * rb, exact: exact, error: ra * rb - exact };
    },
    estimateSum: function (a, b) {
      var ra = model.roundTo(a, 'ones'), rb = model.roundTo(b, 'ones'), exact = a + b;
      return { aRound: ra, bRound: rb, estimate: ra + rb, exact: exact, error: ra + rb - exact };
    },

    /* ---------- the real numbers ---------- */
    abs: function (x) { return x < 0 ? -x : x; },
    opposite: function (x) { return -x; },
    cmpReal: function (a, b) { return a < b ? -1 : (a > b ? 1 : 0); },
    /** 'natural' | 'integer' | 'rational' | 'irrational'.
     *  x is a number, or a tag: {sqrt:n} | {pi:true} | {frac:[p,q]} | {repeating:'3'}. */
    classify: function (x) {
      if (x && typeof x === 'object') {
        if (x.pi) return 'irrational';
        if (x.repeating != null) return 'rational';
        if (x.frac) return model.classify(x.frac[0] / x.frac[1]);
        if (x.sqrt != null) return model.isPerfectSquare(x.sqrt) ? 'rational' : 'irrational';
        return 'rational';
      }
      if (typeof x !== 'number' || !isFinite(x)) return 'rational';
      if (isInt(x)) return x >= 0 ? 'natural' : 'integer';
      return 'rational';
    },

    /* ---------- labels ---------- */
    /** vi: comma decimal, space thousands, U+2212 minus. en: dot decimal, same minus sign.
     *  Trailing zeros after the point are dropped, so 0,50000 prints as 0,5 and 5,000 as 5. */
    text: function (v, lang, dp) {
      var s = dp == null ? String(v) : v.toFixed(dp);
      if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
      if (lang === 'vi') s = s.replace('.', ',');
      return group(s.replace('-', '−'));
    },

    /* ---------- fixed data shared by the widget and the test ---------- */
    DIVISIONS: [
      { id: '5-18', p: 5, q: 18 }, { id: '1-9', p: 1, q: 9 }, { id: '7-22', p: 7, q: 22 },
      { id: '3-4', p: 3, q: 4 }, { id: '3-7', p: 3, q: 7 }, { id: '1-2', p: 1, q: 2 }
    ],
    AREAS: [2, 3, 10, 20, 25, 99],
    VALUES: [
      { id: 'pi', value: 3.14159, vi: '3,14159…', en: '3.14159…' },
      { id: 'big', value: 12591.27, vi: '12 591,27', en: '12 591.27' },
      { id: 'rep', value: 46.333333333333, vi: '46,333…', en: '46.333…' },
      { id: 'neg', value: -1.275345345345, vi: '−1,27(534)', en: '-1.27(534)' },
      { id: 'half', value: 2.35, vi: '2,35', en: '2.35' }
    ]
  };

  /* ---------- the widget ---------- */
  function realLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var W = 520, H = 300;
    var INK = C.ink, BLUE = C.blue, ORANGE = C.orange, GREEN = C.green, PURPLE = C.purple, RED = C.red, MUTED = C.muted;

    var mode = 'divide';
    var dIdx = 0, dSteps = 0;                 /* divide bench: 5 : 18 */
    var aIdx = 3, bSteps = 0;                 /* sqrt bench: areas[3] = 20 */
    var vIdx = 0, pIdx = 5;                   /* round bench: 3,14159 -> hundredths */
    var hit = { term: false, cycle: false, squeeze: false, five: false };

    KL.ui.addStyle('m7-real',
      '.rr-tabs{display:flex;flex-wrap:wrap;gap:.4rem;margin:.4rem 0}' +
      '.rr-row{display:flex;flex-wrap:wrap;gap:.4rem;align-items:center;margin-top:.45rem}' +
      '.rr-row .wk-label{flex:0 0 100%}' +
      '.rr-num{display:flex;flex-wrap:wrap;gap:.35rem}' +
      '.rr-eq{margin-top:.5rem;font-weight:800;font-size:1.1rem;min-height:1.7rem}');

    var svg = S.create(W, H, {
      alt: { vi: 'Ba bảng: phép chia dọc từng chữ số, hình vuông có diện tích cho trước kèm trục số nhỏ vây căn bậc hai, và trục số phóng to giữa hai số làm tròn.', en: 'Three benches: a digit-by-digit long division, a square of given area with a small axis bracketing its root, and a zoomed axis between the two rounding candidates.' },
      maxWidth: W
    });
    var g = el('g');
    svg.appendChild(g);

    var msg = h('div.wk-msg', { 'data-role': 'msg', 'aria-live': 'polite' });
    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var eq = h('div.rr-eq', { 'data-role': 'eq', 'aria-live': 'polite' });

    var tabs = {}, tabBox = h('div.rr-tabs', { 'data-role': 'mode' });
    function mkTab(id, label) {
      var b = h('button.wk-btn', { type: 'button', 'data-value': id, onclick: function () { mode = id; draw(); } });
      b.appendChild(bi(label));
      tabBox.appendChild(b);
      tabs[id] = b;
    }
    mkTab('divide', { vi: 'Máy chia dài', en: 'Long division' });
    mkTab('sqrt', { vi: 'Kìm căn bậc hai', en: 'Squeeze the root' });
    mkTab('round', { vi: 'Làm tròn', en: 'Round' });

    var divBox = h('div.rr-num', { 'data-role': 'frac' });
    model.DIVISIONS.forEach(function (d, i) {
      var b = h('button.wk-btn', { type: 'button', 'data-value': d.id, onclick: function () { dIdx = i; dSteps = 0; draw(); } });
      b.appendChild(bi({ vi: d.p + ' : ' + d.q, en: d.p + ' ÷ ' + d.q }));
      divBox.appendChild(b);
    });
    var stepBtn = h('button.wk-btn', { type: 'button', 'data-role': 'step', onclick: function () { dSteps++; draw(); } });
    stepBtn.appendChild(bi({ vi: 'Chia tiếp 1 chữ số', en: 'One more digit' }));

    var areaBox = h('div.rr-num', { 'data-role': 'n' });
    model.AREAS.forEach(function (n, i) {
      var b = h('button.wk-btn', { type: 'button', 'data-value': String(n), onclick: function () { aIdx = i; bSteps = 0; draw(); } });
      b.appendChild(bi({ vi: 'S = ' + n, en: 'A = ' + n }));
      areaBox.appendChild(b);
    });
    var tightBtn = h('button.wk-btn', { type: 'button', 'data-role': 'tighten', onclick: function () { bSteps = Math.min(bSteps + 1, 4); draw(); } });
    tightBtn.appendChild(bi({ vi: 'Siết khoảng', en: 'Tighten' }));
    var wideBtn = h('button.wk-btn', { type: 'button', 'data-role': 'wide', onclick: function () { bSteps = 0; draw(); } });
    wideBtn.appendChild(bi({ vi: 'Về số tự nhiên', en: 'Back to whole' }));

    var valBox = h('div.rr-num', { 'data-role': 'val' });
    model.VALUES.forEach(function (v, i) {
      var b = h('button.wk-btn', { type: 'button', 'data-value': v.id, onclick: function () { vIdx = i; draw(); } });
      b.appendChild(bi({ vi: v.vi, en: v.en }));
      valBox.appendChild(b);
    });
    var placeBox = h('div.rr-num', { 'data-role': 'place' });
    ['hundreds', 'ones', 'tenths', 'hundredths', 'thousandths'].forEach(function (id) {
      var b = h('button.wk-btn', { type: 'button', 'data-value': id, onclick: function () { pIdx = model.PLACE_IDS.indexOf(id); draw(); } });
      b.appendChild(bi({ vi: PLACES[id].vi, en: PLACES[id].en }));
      placeBox.appendChild(b);
    });

    /* --- tiny drawing helpers (all sizes >= 28 in a 520-wide frame) --- */
    function big(x, y, s, fill, size, anchor) {
      return el('text', { x: x, y: y, 'text-anchor': anchor || 'middle', 'font-size': size || 30,
        'font-weight': 800, fill: fill || INK, stroke: '#fff', 'stroke-width': 5, 'paint-order': 'stroke',
        'stroke-linejoin': 'round', text: s });
    }
    function lab(x, y, pair, size, fill, anchor) {
      return S.biText(x, y, pair, { size: size || 28, weight: 800, fill: fill || MUTED, anchor: anchor || 'middle' });
    }
    /** Axis whose tick positions come from exact proportional mapping. */
    function axis(x0, x1, y, a, b, ticks) {
      var out = [], X = function (v) { return x0 + (v - a) * (x1 - x0) / (b - a); };
      out.push(el('line', { x1: x0 - 12, y1: y, x2: x1 + 14, y2: y, stroke: INK, 'stroke-width': 4, 'stroke-linecap': 'round' }));
      out.push(el('path', { d: 'M' + (x1 + 14) + ',' + y + ' l-12,-7 l0,14 z', fill: INK }));
      (ticks || []).forEach(function (t) {
        out.push(el('line', { x1: X(t.v), y1: y - 15, x2: X(t.v), y2: y + 15, stroke: t.color || INK, 'stroke-width': 4 }));
      });
      return { X: X, nodes: out };
    }
    function frame() {
      g.appendChild(el('rect', { x: 16, y: 26, width: W - 32, height: 254, rx: 18, fill: '#ffffff', stroke: C.line, 'stroke-width': 2.5 }));
    }
    function clampX(x) { return Math.max(120, Math.min(400, x)); }

    /* --- bench 1: long division --- */
    function drawDivide() {
      var d = model.DIVISIONS[dIdx], r = model.longDivision(d.p, d.q, dSteps + 1);
      var shown = Math.min(dSteps, r.digits.length);
      frame();
      /* row 1: the division and its compact result (language-specific separators) */
      var full = model.formatDecimal(d.p, d.q);
      g.appendChild(lab(260, 70, { vi: d.p + ' : ' + d.q + ' = ' + full.vi, en: d.p + ' ÷ ' + d.q + ' = ' + full.en.replace(',', '.') }, 32, PURPLE));
      /* row 2: the digits found so far (at most 6 cells: 3 : 7 has a 6-digit period), left part of the frame */
      var cell = 42, x0 = 44, yTop = 168, cx0 = x0 + 36;
      g.appendChild(big(x0, yTop, String(r.intPart) + ',', INK, 32));
      for (var i = 0; i < shown; i++) {
        var cyc = !r.terminating && r.period != null && i >= r.repeatStart;
        g.appendChild(el('rect', { x: cx0 + i * cell, y: yTop - 34, width: cell - 7, height: 44, rx: 9,
          fill: cyc ? '#fef3c7' : '#e0e7ff', stroke: cyc ? ORANGE : BLUE, 'stroke-width': 3 }));
        g.appendChild(big(cx0 + i * cell + (cell - 7) / 2, yTop - 2, String(r.digits[i]), cyc ? '#92400e' : '#1d4ed8', 30));
      }
      if (r.period != null && shown > r.repeatStart) {
        var cA = cx0 + r.repeatStart * cell - 3, cB = cx0 + shown * cell - 4;
        g.appendChild(el('path', { d: 'M' + cA + ',' + (yTop + 18) + ' L' + cA + ',' + (yTop + 30) + ' L' + cB + ',' + (yTop + 30) + ' L' + cB + ',' + (yTop + 18),
          fill: 'none', stroke: ORANGE, 'stroke-width': 4 }));
        g.appendChild(lab(Math.max(110, (cA + cB) / 2), yTop + 64, { vi: 'chu kì', en: 'cycle' }, 28, ORANGE));
      }
      /* right: the current remainder in a ring (green = 0, red = still alive) */
      var rem = r.residues[Math.min(r.residues.length - 1, shown)], alive = rem !== 0;
      g.appendChild(el('circle', { cx: 436, cy: 156, r: 34, fill: alive ? '#fee2e2' : '#dcfce7', stroke: alive ? RED : GREEN, 'stroke-width': 4 }));
      g.appendChild(big(436, 167, String(rem), alive ? RED : GREEN, 30));
      g.appendChild(lab(436, 226, { vi: 'số dư', en: 'remainder' }, 28, MUTED));

      var compact = model.formatDecimal(d.p, d.q);
      setReadout([
        { vi: 'Thương: ' + model.formatDecimal(d.p, d.q, Math.max(3, shown)).vi, en: 'Quotient: ' + model.formatDecimal(d.p, d.q, Math.max(3, shown)).en },
        { vi: r.terminating ? 'Hữu hạn' : (r.period != null ? 'Vô hạn tuần hoàn, chu kì ' + r.period : 'Đang chia…'),
          en: r.terminating ? 'Finite' : (r.period != null ? 'Repeating, cycle ' + r.period : 'Dividing…') },
        { vi: 'Mẫu ' + r.denominator + ' = ' + (model.primeFactors(r.denominator).join(' × ') || '1'),
          en: 'Denominator ' + r.denominator + ' = ' + (model.primeFactors(r.denominator).join(' x ') || '1') }
      ], compact.kind === 'finite'
        ? { vi: 'Dư về 0: phép chia dứt điểm, số này hữu tỉ viết gọn được.', en: 'The remainder hits 0: the division ends, so this is a terminating decimal.' }
        : { vi: 'Số dư quay lại một số dư cũ ⇒ mọi chữ số sau cũng quay lại.', en: 'Once a remainder comes back, every later digit comes back too.' });
      setEq(d.p + ' : ' + d.q + ' = ' + compact.vi);
      if (r.terminating && shown >= r.digits.length) { hit.term = true; ctx.done('chia-dung'); }
      if (r.period != null && shown > r.repeatStart) { hit.cycle = true; ctx.done('chu-ki'); }
    }

    /* --- bench 2: squeezing a square root --- */
    function drawSqrt() {
      var n = model.AREAS[aIdx], whole = model.sqrtBetween(n), sq = model.bisectSqrt(n, bSteps);
      var side = Math.sqrt(n), dp = bSteps;
      frame();
      g.appendChild(lab(112, 70, { vi: 'S = ' + n, en: 'A = ' + n }, 30, INK));
      /* the square is drawn to scale: side * 11 px, so area 99 really looks ~5 times area 20 */
      var px = side * 11, sx = 44, sy = 232;
      g.appendChild(el('rect', { x: sx, y: sy - px, width: px, height: px, rx: 3, fill: '#dbeafe', stroke: BLUE, 'stroke-width': 4 }));
      g.appendChild(big(Math.max(84, sx + px / 2), sy + 36, model.text(side, 'vi', 3), BLUE, 28));
      var a0 = whole.lo - 0.7, b0 = (whole.exact ? whole.lo : whole.hi) + 0.7;
      var A = axis(252, 470, 140, a0, b0, whole.exact ? [{ v: whole.lo }] : [{ v: whole.lo }, { v: whole.hi }]);
      A.nodes.forEach(function (nd) { g.appendChild(nd); });
      g.appendChild(big(A.X(whole.lo), 184, String(whole.lo), INK, 28));
      if (!whole.exact) g.appendChild(big(A.X(whole.hi), 184, String(whole.hi), INK, 28));
      if (whole.exact) {
        g.appendChild(el('circle', { cx: A.X(whole.lo), cy: 140, r: 12, fill: GREEN, stroke: '#fff', 'stroke-width': 3 }));
        g.appendChild(lab(361, 70, { vi: 'đúng bằng ' + whole.lo, en: 'exactly ' + whole.lo }, 28, GREEN));
        g.appendChild(big(361, 240, '√' + n + ' = ' + whole.lo, GREEN, 30));
      } else {
        g.appendChild(el('rect', { x: A.X(sq.lo), y: 130, width: Math.max(3, A.X(sq.hi) - A.X(sq.lo)), height: 20, rx: 7, fill: ORANGE, 'fill-opacity': 0.6 }));
        g.appendChild(el('circle', { cx: A.X(side), cy: 140, r: 12, fill: PURPLE, stroke: '#fff', 'stroke-width': 3 }));
        if (bSteps > 0) {   /* lower bound to the left of its tick, upper bound to the right: never on top of each other */
          g.appendChild(big(A.X(sq.lo) - 4, 220, model.text(sq.lo, 'vi', dp), '#c2410c', 28, 'end'));
          g.appendChild(big(A.X(sq.hi) + 4, 220, model.text(sq.hi, 'vi', dp), '#c2410c', 28, 'start'));
        }
        g.appendChild(big(361, 266, whole.lo + ' < √' + n + ' < ' + whole.hi, PURPLE, 30));
      }
      setReadout([
        { vi: 'Hai số tự nhiên vây: ' + whole.lo + ' và ' + whole.hi, en: 'Whole bounds: ' + whole.lo + ' and ' + whole.hi },
        { vi: 'Vì ' + whole.lo + '² = ' + whole.loSq + ' < ' + n + ' < ' + whole.hiSq + ' = ' + whole.hi + '²', en: 'Since ' + whole.lo + '² = ' + whole.loSq + ' < ' + n + ' < ' + whole.hiSq + ' = ' + whole.hi + '²' },
        { vi: 'Khoảng hiện tại: ' + model.text(sq.lo, 'vi', dp) + ' → ' + model.text(sq.hi, 'vi', dp), en: 'Current interval: ' + model.text(sq.lo, 'en', dp) + ' → ' + model.text(sq.hi, 'en', dp) },
        { vi: 'Bề rộng: ' + model.text(sq.width, 'vi', dp), en: 'Width: ' + model.text(sq.width, 'en', dp) }
      ], whole.exact
        ? { vi: n + ' là số chính phương nên √' + n + ' là số tự nhiên, không phải số vô tỉ.', en: n + ' is a perfect square, so its root is a natural number, not irrational.' }
        : { vi: 'Cạnh mà bình phương đúng bằng ' + n + ' nằm trong đoạn tô cam.', en: 'The side whose square is exactly ' + n + ' lies inside the shaded part.' });
      setEq('√' + n + ' ≈ ' + model.text(side, 'vi', 3) + '…');
      if (!whole.exact && bSteps >= 1) { hit.squeeze = true; ctx.done('chen-giua'); }
    }

    /* --- bench 3: rounding --- */
    function drawRound() {
      var v = model.VALUES[vIdx], r = model.roundInfo(v.value, model.PLACE_IDS[pIdx]);
      var dp = Math.max(0, r.dec);
      frame();
      g.appendChild(lab(260, 60, { vi: 'nhìn chữ số: ' + r.digitAfter, en: 'look at digit: ' + r.digitAfter }, 30, r.up ? RED : GREEN));
      var A = axis(90, 430, 150, r.left, r.right, [{ v: r.left, color: BLUE }, { v: r.right, color: ORANGE }]);
      A.nodes.forEach(function (nd) { g.appendChild(nd); });
      g.appendChild(big(A.X(r.left), 200, model.text(r.left, 'vi', dp), BLUE, 28));
      g.appendChild(big(A.X(r.right), 200, model.text(r.right, 'vi', dp), ORANGE, 28));
      g.appendChild(el('circle', { cx: A.X(v.value), cy: 150, r: 13, fill: PURPLE, stroke: '#fff', 'stroke-width': 3 }));
      g.appendChild(lab(clampX(A.X(v.value)), 238, { vi: v.vi, en: v.en }, 28, PURPLE));
      var nearer = r.up ? r.right : r.left;
      g.appendChild(el('path', { d: 'M' + A.X(v.value) + ',112 Q' + ((A.X(v.value) + A.X(nearer)) / 2) + ',82 ' + A.X(nearer) + ',112',
        fill: 'none', stroke: r.up ? ORANGE : BLUE, 'stroke-width': 6, 'stroke-linecap': 'round' }));
      setReadout([
        { vi: 'Hàng làm tròn: ' + r.placeVi, en: 'Rounding place: ' + r.placeEn },
        { vi: 'Độ chính xác: ' + model.text(r.precision, 'vi', 5), en: 'Precision: ' + model.text(r.precision, 'en', 5) },
        { vi: 'Chữ số giữ: ' + r.digitAt + ' → ' + (r.up ? 'tăng 1' : 'giữ nguyên'), en: 'Kept digit: ' + r.digitAt + ' → ' + (r.up ? 'up 1' : 'unchanged') },
        { vi: 'Kết quả: ' + model.text(r.result, 'vi', dp), en: 'Result: ' + model.text(r.result, 'en', dp) }
      ], r.up
        ? { vi: 'Vì ' + r.digitAfter + ' ≥ 5 nên điểm gần ' + model.text(r.right, 'vi', dp) + ' hơn.', en: 'Since ' + r.digitAfter + ' ≥ 5, the point is nearer to ' + model.text(r.right, 'en', dp) + '.' }
        : { vi: 'Vì ' + r.digitAfter + ' < 5 nên điểm gần ' + model.text(r.left, 'vi', dp) + ' hơn.', en: 'Since ' + r.digitAfter + ' < 5, the point is nearer to ' + model.text(r.left, 'en', dp) + '.' });
      setEq(v.vi + ' ≈ ' + model.text(r.result, 'vi', dp) + '  (' + r.placeVi + ')');
      if (r.digitAfter === 5) { hit.five = true; ctx.done('nam-len'); }
    }

    function setReadout(items, m) {
      S.clear(readout);
      items.forEach(function (it) { readout.appendChild(h('span.wk-value', null, [bi(it)])); });
      S.clear(msg);
      msg.appendChild(bi(m));
    }
    function setEq(s) { S.clear(eq); eq.appendChild(h('span', { text: s })); }

    var rowDiv = h('div.wk-controls.rr-row', { 'data-role': 'frac-row' }, [
      h('span.wk-label', null, [bi({ vi: 'Chọn phép chia rồi bấm chia tiếp', en: 'Pick a division, then add digits' })]), divBox, stepBtn
    ]);
    var rowSqrt = h('div.wk-controls.rr-row', { 'data-role': 'n-row' }, [
      h('span.wk-label', null, [bi({ vi: 'Chọn diện tích, rồi siết khoảng chứa cạnh', en: 'Pick an area, then tighten the interval' })]), areaBox, tightBtn, wideBtn
    ]);
    var rowRound = h('div.wk-controls.rr-row', { 'data-role': 'round-row' }, [
      h('span.wk-label', null, [bi({ vi: 'Chọn số và hàng làm tròn', en: 'Pick a number and a place' })]), valBox,
      h('span.wk-label', null, [bi({ vi: 'Làm tròn đến hàng', en: 'Round to the place' })]), placeBox
    ]);

    function draw() {
      Object.keys(tabs).forEach(function (id) { tabs[id].setAttribute('aria-pressed', String(mode === id)); });
      rowDiv.hidden = mode !== 'divide';
      rowSqrt.hidden = mode !== 'sqrt';
      rowRound.hidden = mode !== 'round';
      S.clear(g);
      if (mode === 'divide') drawDivide(); else if (mode === 'sqrt') drawSqrt(); else drawRound();
    }

    host.appendChild(tabBox);
    host.appendChild(svg);
    host.appendChild(rowDiv);
    host.appendChild(rowSqrt);
    host.appendChild(rowRound);
    host.appendChild(eq);
    host.appendChild(readout);
    host.appendChild(msg);
    draw();

    return {
      destroy: function () {},
      state: function () {
        return { mode: mode, dIdx: dIdx, dSteps: dSteps, aIdx: aIdx, bSteps: bSteps, vIdx: vIdx, pIdx: pIdx,
          hit: { term: hit.term, cycle: hit.cycle, squeeze: hit.squeeze, five: hit.five } };
      }
    };
  }
  realLab.model = model;
  KL.registerWidget('m7-real/real-lab', realLab);
})(typeof window !== 'undefined' ? window : globalThis);
