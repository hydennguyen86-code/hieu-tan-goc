/* m4-divide-2digit widgets: "trial-quotient" = Thử thương (chia cho số có hai chữ số, CT GDPT 2018).
 * Pure model: KL.widgets['m4-divide-2digit/trial-quotient'].model (no DOM; shared with lesson.js figures).
 * Counted / verified SVG classes:
 *   - Vertical division digits: <text class="dg" data-row="a|prod|rem|line|d|q" data-col x y>
 * Uses only real KL APIs (KL.svg.*, KL.ui.*, KL.i18n.node). Only calls ctx.done(id). */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', BLUE = '#1d4ed8', ORANGE = '#c2410c', GREEN = '#15803d', RED = '#dc2626', PURPLE = '#6d28d9';

  var PRESETS = [
    { id: 'p162', a: 162, d: 27, startQ: 5, task: 't-162-27', label: { vi: '162 : 27', en: '162 ÷ 27' } },
    { id: 'p192', a: 192, d: 34, startQ: 6, task: 't-192-34', label: { vi: '192 : 34', en: '192 ÷ 34' } },
    { id: 'p315', a: 315, d: 38, startQ: 7, task: 't-315-38', label: { vi: '315 : 38', en: '315 ÷ 38' } }
  ];

  function f1(v) { return +(+v).toFixed(1); }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, ' '); }
  function num(x, y, s, size, fill, anchor, cls, extra) {
    return '<text' + (cls ? ' class="' + cls + '"' : '') + (extra || '') + ' x="' + f1(x) + '" y="' + f1(y) +
      '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 22) + '" font-weight="800" fill="' +
      (fill || INK) + '">' + KL.svg.esc(String(s)) + '</text>';
  }
  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var fs = opts.size || 22;
    var anchor = opts.anchor || 'middle';
    var weight = opts.weight || 800;
    var fill = opts.fill || INK;
    if (String(vi) === String(en)) {
      return '<text x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + KL.svg.esc(String(vi)) + '</text>';
    }
    var enFs = Math.max(18, Math.round(fs * 0.86));
    var gap = Math.ceil(fs * 1.15);
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + KL.svg.esc(String(vi)) + '</text>' +
      '<text class="en" x="' + f1(x) + '" y="' + f1(y + gap) + '" text-anchor="' + anchor + '" font-size="' + enFs + '" font-weight="600" fill="' + fill + '" opacity="0.82">' + KL.svg.esc(String(en)) + '</text>' +
      '</g>';
  }

  function round10(d) { return Math.round(d / 10) * 10; }
  function clampQ(q) { return Math.max(1, Math.min(9, q)); }

  /** Evaluate a single trial quotient digit q for a : d. */
  function tryQuotient(a, d, q) {
    if (typeof a !== 'number' || typeof d !== 'number' || d < 10 || d > 99 || q < 0 || q > 9) {
      throw new Error('m4-divide-2digit: invalid tryQuotient(' + a + ',' + d + ',' + q + ')');
    }
    var prod = q * d;
    var diff = a - prod;
    var status = prod > a ? 'too-big' : (diff >= d ? 'too-small' : 'ok');
    return {
      a: a, d: d, q: q,
      prod: prod,
      diff: diff,
      over: prod > a ? prod - a : 0,
      rem: prod <= a ? diff : null,
      status: status
    };
  }

  /** Full Vietnamese long division for integer a >= 1 and 2-digit divisor d (10..99). */
  function divSteps(a, d) {
    if (typeof a !== 'number' || typeof d !== 'number' || a < 1 || d < 10 || d > 99) {
      throw new Error('m4-divide-2digit: invalid divSteps(' + a + ',' + d + ')');
    }
    var s = String(a), n = s.length, k = 0, partial = 0, steps = [], qs = '', rem = 0;
    do { partial = partial * 10 + Number(s[k]); k++; } while (partial < d && k < n);
    var first = true;
    for (;;) {
      var q = Math.floor(partial / d);
      var prod = q * d;
      var prevRem = rem;
      rem = partial - prod;
      steps.push({
        end: k - 1,
        partial: partial,
        q: q,
        prod: prod,
        rem: rem,
        brought: first ? null : Number(s[k - 1]),
        line: first ? null : { text: (prevRem ? String(prevRem) : '') + s[k - 1], end: k - 1 }
      });
      qs += String(q);
      first = false;
      if (k >= n) break;
      partial = rem * 10 + Number(s[k]);
      k++;
    }
    return {
      a: a, d: d,
      quotient: Number(qs),
      remainder: rem,
      steps: steps,
      remLine: { text: String(rem), end: n - 1 }
    };
  }

  /** Verify division with remainder: q * d + r === a and 0 <= r < d. */
  function checkDiv(a, d, q, r) {
    return Number.isInteger(q) && Number.isInteger(r) && r >= 0 && r < d && q * d + r === a;
  }

  /** Single-step trial quotient vertical SVG (viewBox 400 x 224), with exact column alignment
   *  for dividend a, trial product q * d, and remainder.
   *  opts.hideVerdict: question figure, no verdict strip and no verdict colours (viewBox 400 x 168). */
  function trialSvg(a, d, q, opts) {
    opts = opts || {};
    var r = tryQuotient(a, d, q);
    var cell = 34, size = 26;
    var sa = String(a), sp = String(r.prod);
    var nCols = Math.max(sa.length, sp.length);
    var xRight = 152;
    function colX(c) { return f1(xRight - c * cell); }

    var yA = 56, yP = 96, yLine = 108, yR = 142;
    var xv = xRight + 28, qx = xv + 20;
    var plain = !!opts.hideVerdict, H = plain ? 168 : 224;
    var statusColor = plain ? INK : r.status === 'ok' ? GREEN : (r.status === 'too-big' ? RED : ORANGE);
    var statusBg = plain ? '#fff' : r.status === 'ok' ? '#dcfce7' : (r.status === 'too-big' ? '#fee2e2' : '#ffedd5');

    var s = '<svg viewBox="0 0 400 ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + H + '" rx="16" fill="#f8fafc"/>';
    s += '<g class="col-div" data-a="' + a + '" data-d="' + d + '" data-q="' + q + '">';

    sa.split('').reverse().forEach(function (ch, c) {
      s += num(colX(c), yA, ch, size, INK, 'middle', 'dg', ' data-row="a" data-col="' + c + '"');
    });
    s += num(colX(nCols - 1) - 24, yP, '−', size, statusColor);
    sp.split('').reverse().forEach(function (ch, c) {
      s += num(colX(c), yP, ch, size, statusColor, 'middle', 'dg', ' data-row="prod" data-col="' + c + '"');
    });
    s += '<line x1="' + f1(colX(nCols - 1) - 18) + '" y1="' + yLine + '" x2="' + f1(xRight + 16) + '" y2="' + yLine + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';

    if (r.status !== 'too-big') {
      String(r.rem).split('').reverse().forEach(function (ch, c) {
        s += num(colX(c), yR, ch, size, statusColor, 'middle', 'dg', ' data-row="rem" data-col="' + c + '"');
      });
    } else {
      s += T(colX(0) + 8, 128, 'quá to', 'too big', { size: 22, fill: statusColor, anchor: 'end' });   // no negative numbers in grade 4
    }

    s += '<path d="M' + xv + ',26 V152" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>';
    s += '<path d="M' + xv + ',68 H' + (xv + 106) + '" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>';
    s += num(qx + 22, yA, d, size, BLUE, 'middle', 'dg', ' data-row="d" data-col="0"');
    s += '<rect x="' + (qx - 4) + '" y="76" width="52" height="40" rx="8" fill="' + statusBg + '" stroke="' + statusColor + '" stroke-width="3"/>';
    s += num(qx + 22, 105, q, size, statusColor, 'middle', 'dg', ' data-row="q" data-col="0"');
    s += num(qx + 124, 104, d + '×' + q + '=' + r.prod, 22, statusColor);
    s += '</g>';
    if (plain) return s + '</svg>';

    s += '<rect x="18" y="160" width="364" height="58" rx="12" fill="' + statusBg + '" stroke="' + statusColor + '" stroke-width="2.5"/>';
    if (r.status === 'too-big') {
      s += T(200, 184, 'Quá to! Vượt ' + r.over + ' → giảm 1', 'Too big! Over by ' + r.over + ' → −1', { size: 22, weight: 800, fill: RED });
    } else if (r.status === 'too-small') {
      s += T(200, 184, 'Dư ' + r.rem + ' ≥ ' + d + ' → tăng 1', 'Rem ' + r.rem + ' ≥ ' + d + ' → +1', { size: 22, weight: 800, fill: ORANGE });
    } else {
      s += T(200, 184, 'Vừa đúng! Dư ' + r.rem + ' < ' + d, 'Just right! Rem ' + r.rem + ' < ' + d, { size: 22, weight: 800, fill: GREEN });
    }
    return s + '</svg>';
  }

  /** Multi-step Vietnamese long division SVG string with exact column x-coordinates.
   *  opts: { x0, y0, cell, size, wrongQ, hiStep, h } */
  function div2Svg(a, d, opts) {
    opts = opts || {};
    var calc = divSteps(a, d);
    var cell = opts.cell || 32, size = opts.size || 24, rowH = size + 12;
    var sa = String(a), n = sa.length;
    var x0 = opts.x0 != null ? opts.x0 : 28;
    var y0 = opts.y0 != null ? opts.y0 : 24;
    var xv = x0 + n * cell + 14;
    var qx = xv + 18;
    var qStr = opts.wrongQ != null ? String(opts.wrongQ) : String(calc.quotient);
    var qw = Math.round(size * 0.72);

    function colX(idxFromLeft) { return f1(x0 + idxFromLeft * cell + cell / 2); }
    function base(r) { return y0 + size + r * rowH; }

    var rows = opts.wrongQ != null ? 2 : (calc.steps.length + 1);
    var s = '<g class="col-div" data-a="' + a + '" data-d="' + d + '" data-q="' + qStr + '">';

    sa.split('').forEach(function (ch, i) {
      s += num(colX(i), base(0), ch, size, INK, 'middle', 'dg', ' data-row="a" data-col="' + i + '"');
    });

    var barBottom = base(rows - 1) + 10;
    s += '<path d="M' + xv + ',' + (y0 + 2) + ' V' + barBottom + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    s += '<path d="M' + xv + ',' + (base(0) + 10) + ' H' + f1(qx + Math.max(qStr.length, 2) * qw + 26) + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';

    s += num(qx + 22, base(0), d, size, BLUE, 'middle', 'dg', ' data-row="d" data-col="0"');

    qStr.split('').forEach(function (ch, i) {
      var fill = opts.wrongQ != null ? RED : (ch === '0' ? RED : PURPLE);
      s += num(qx + 10 + i * qw, base(1), ch, size, fill, 'middle', 'dg', ' data-row="q" data-col="' + i + '"');
    });

    if (opts.wrongQ == null) {
      calc.steps.forEach(function (st, k) {
        if (st.line) {
          var txt = st.line.text;
          var startIdx = st.line.end - txt.length + 1;
          if (opts.hiStep === k) {
            s += '<rect x="' + f1(colX(startIdx) - cell / 2 + 2) + '" y="' + f1(base(k) - size + 2) + '" width="' + f1(txt.length * cell - 4) + '" height="' + f1(size + 8) + '" rx="8" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="2.5"/>';
          }
          txt.split('').forEach(function (ch, j) {
            var col = startIdx + j;
            s += num(colX(col), base(k), ch, size, INK, 'middle', 'dg', ' data-row="line-' + k + '" data-col="' + col + '"');
          });
        }
      });
      var rt = calc.remLine.text;
      var rStart = calc.remLine.end - rt.length + 1;
      rt.split('').forEach(function (ch, j) {
        var col = rStart + j;
        s += num(colX(col), base(calc.steps.length), ch, size, calc.remainder ? RED : GREEN, 'middle', 'dg', ' data-row="rem" data-col="' + col + '"');
      });
    }
    return s + '</g>';
  }

  var model = {
    PRESETS: PRESETS,
    round10: round10,
    clampQ: clampQ,
    tryQuotient: tryQuotient,
    divSteps: divSteps,
    checkDiv: checkDiv,
    fmt: fmt,
    trialSvg: trialSvg,
    div2Svg: div2Svg
  };

  function setBi(el, bi) {
    KL.ui.clear(el);
    el.appendChild(KL.i18n.node(bi));
  }

  function trialQuotientWidget(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    KL.ui.addStyle('m4-divide-2digit',
      '.dv4-lab .wk-seg button{min-height:46px;font-size:1rem;font-weight:800}' +
      '.dv4-step{display:flex;align-items:center;justify-content:center;gap:.8rem;margin:.65rem 0}' +
      '.dv4-step .wk-btn{min-width:56px;min-height:52px;font-size:1.35rem;font-weight:800}' +
      '.dv4-qval{font-size:1.25rem;font-weight:900;min-width:8.5rem;text-align:center;color:#1e293b}');

    var st = { presetIdx: 0, q: PRESETS[0].startQ, done: {} };
    var wrap = h('div.dv4-lab');
    host.appendChild(wrap);

    var seg = h('div.wk-seg', { role: 'group', 'data-role': 'presets' });
    wrap.appendChild(h('div.wk-controls', null, [
      h('div.wk-group', null, [bi({ vi: 'Chọn phép chia', en: 'Choose a division' }, 'span', 'wk-label'), seg])
    ]));

    var svg = S.create(400, 224, { alt: { vi: 'Đặt tính thử thương cho phép chia số có hai chữ số', en: 'Trial quotient board for two-digit division' } });
    var g = S.el('g');
    svg.appendChild(g);
    wrap.appendChild(svg);

    var btnMinus = h('button.wk-btn', { type: 'button', 'data-role': 'q-minus', 'aria-label': 'Giảm thương / Smaller quotient', onclick: function () { stepQ(-1); } }, '−1');
    var btnPlus = h('button.wk-btn', { type: 'button', 'data-role': 'q-plus', 'aria-label': 'Tăng thương / Bigger quotient', onclick: function () { stepQ(1); } }, '+1');
    var qLabel = h('span.dv4-qval', { 'data-role': 'q-val' });
    wrap.appendChild(h('div.dv4-step', null, [btnMinus, qLabel, btnPlus]));

    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(msg);

    function current() { return PRESETS[st.presetIdx]; }
    function selectPreset(idx) {
      st.presetIdx = idx;
      st.q = PRESETS[idx].startQ;
      draw();
    }
    function stepQ(delta) {
      st.q = clampQ(st.q + delta);
      draw();
    }

    function drawPresets() {
      KL.ui.clear(seg);
      PRESETS.forEach(function (p, i) {
        seg.appendChild(h('button', {
          type: 'button',
          'data-value': p.id,
          'aria-pressed': st.presetIdx === i ? 'true' : 'false',
          onclick: function () { selectPreset(i); }
        }, [bi(p.label)]));
      });
    }

    function draw() {
      var p = current();
      var r = tryQuotient(p.a, p.d, st.q);
      drawPresets();
      var inner = trialSvg(p.a, p.d, st.q).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
      g.innerHTML = inner;
      btnMinus.disabled = st.q <= 1;
      btnPlus.disabled = st.q >= 9;
      setBi(qLabel, { vi: 'Thương thử: ' + st.q, en: 'Trial: ' + st.q });

      if (r.status === 'ok') {
        if (!st.done[p.task]) {
          st.done[p.task] = true;
          ctx.done(p.task);
        }
        setBi(msg, {
          vi: 'Đúng thương ' + r.q + '! Thử lại: ' + r.q + ' × ' + p.d + (r.rem ? ' + ' + r.rem : '') + ' = ' + p.a + ' (dư ' + r.rem + ' < ' + p.d + ').',
          en: 'Right quotient ' + r.q + '! Check: ' + r.q + ' × ' + p.d + (r.rem ? ' + ' + r.rem : '') + ' = ' + p.a + ' (rem ' + r.rem + ' < ' + p.d + ').'
        });
      } else if (r.status === 'too-big') {
        setBi(msg, {
          vi: 'Thử ' + st.q + ': ' + p.d + ' × ' + st.q + ' = ' + r.prod + ', lớn hơn ' + p.a + '. Con bấm −1 để giảm thương.',
          en: 'Try ' + st.q + ': ' + p.d + ' × ' + st.q + ' = ' + r.prod + ', more than ' + p.a + '. Tap −1 to lower it.'
        });
      } else {
        setBi(msg, {
          vi: 'Thử ' + st.q + ' còn dư ' + r.rem + ', chưa bé hơn số chia ' + p.d + '. Con bấm +1 để tăng thương.',
          en: 'Trying ' + st.q + ' leaves ' + r.rem + ', which is not less than ' + p.d + '. Tap +1 to raise the quotient.'
        });
      }
    }

    draw();
    return { destroy: function () {} };
  }

  trialQuotientWidget.model = model;
  KL.registerWidget('m4-divide-2digit/trial-quotient', trialQuotientWidget);
})(typeof window !== 'undefined' ? window : globalThis);
