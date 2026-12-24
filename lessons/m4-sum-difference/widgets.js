/* m4-sum-difference widgets: "two-bars" = Hai thanh băng (tìm hai số khi biết tổng và hiệu).
 * Pure model: KL.widgets['m4-sum-difference/two-bars'].model (no DOM; shared with lesson.js figures).
 * Counted SVG classes: <rect class="bar-a" data-value>, <rect class="bar-b" data-value>,
 * <rect class="bar-diff" data-value>, <rect class="bar-eq" data-value>.
 * Uses only real KL APIs (KL.svg.*, KL.ui.*, KL.i18n.node). Only calls ctx.done(id). */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', ORANGE = '#c2410c', GREEN = '#15803d', RED = '#dc2626', PURPLE = '#6d28d9';

  var PRESETS = [
    { id: 'p40', total: 40, startA: 20, step: 2, task: 't-diff-8',  targetDiff: 8,  label: { vi: 'Tổng 40', en: 'Sum 40' } },
    { id: 'p60', total: 60, startA: 30, step: 3, task: 't-diff-18', targetDiff: 18, label: { vi: 'Tổng 60', en: 'Sum 60' } },
    { id: 'p36', total: 36, startA: 24, step: 2, task: 't-equal',   targetDiff: 0,  label: { vi: '24 và 12', en: '24 & 12' } }
  ];

  function f1(v) { return +(+v).toFixed(1); }
  function T(x, y, vi, en, o) {
    o = o || {};
    var fs = o.size || 22, ef = Math.max(18, Math.round(fs * 0.85)), gap = Math.ceil(fs * 1.15);
    var a = o.anchor || 'middle', w = o.weight ? ' font-weight="' + o.weight + '"' : '', f = ' fill="' + (o.fill || INK) + '"';
    if (vi === en) return '<text x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + a + '" font-size="' + fs + '"' + w + f + '>' + KL.svg.esc(vi) + '</text>';
    return '<g class="bi-svg"><text class="vi" x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + a + '" font-size="' + fs + '"' + w + f + '>' + KL.svg.esc(vi) + '</text>' +
      '<text class="en" x="' + f1(x) + '" y="' + f1(y + gap) + '" text-anchor="' + a + '" font-size="' + ef + '"' + w + f + '>' + KL.svg.esc(en) + '</text></g>';
  }
  function num(x, y, s, size, fill, anchor) {
    return '<text x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + (anchor || 'middle') +
      '" font-size="' + (size || 22) + '" font-weight="800" fill="' + (fill || INK) + '">' + KL.svg.esc(String(s)) + '</text>';
  }

  /** Solve a sum-and-difference problem: big = (sum + diff) / 2, small = (sum - diff) / 2. */
  function solve(sum, diff) {
    if (typeof sum !== 'number' || typeof diff !== 'number' || diff < 0 || diff > sum) {
      throw new Error('m4-sum-difference: invalid sum/diff (' + sum + ', ' + diff + ')');
    }
    var big = (sum + diff) / 2;
    var small = (sum - diff) / 2;
    return {
      sum: sum,
      diff: diff,
      big: big,
      small: small,
      transfer: diff / 2,
      exact: Number.isInteger(big) && Number.isInteger(small)
    };
  }

  /** Verify candidate big and small against sum and diff. */
  function check(sum, diff, big, small) {
    return big >= small && big + small === sum && big - small === diff;
  }

  /** Compute bar state for a tape of fixed `total` split at `a`. */
  function splitState(total, a) {
    var b = total - a;
    var big = Math.max(a, b);
    var small = Math.min(a, b);
    var diff = Math.abs(a - b);
    return { total: total, a: a, b: b, big: big, small: small, diff: diff, transfer: diff / 2 };
  }

  /** Move split point by `delta`, clamped inside [step, total - step]. */
  function move(total, a, delta, step) {
    var lo = step || 2, hi = total - lo;
    return Math.max(lo, Math.min(hi, a + delta));
  }

  /** Proportional two-bar comparison SVG (viewBox 400 x 216) for the interactive widget.
   *  Bar widths are strictly proportional to values: scale = maxW / total. */
  function tapeSvg(total, a) {
    var st = splitState(total, a);
    var x0 = 104, maxW = 274, scale = maxW / total;
    var wA = f1(st.a * scale), wB = f1(st.b * scale);
    var wSmall = f1(st.small * scale), wDiff = f1(st.diff * scale);
    var s = '<rect width="400" height="216" rx="14" fill="#f8fafc"/>';
    // Top tape showing fixed total split into A + B
    s += T(52, 34, 'Tổng', 'Sum', { size: 22, weight: 800, fill: PURPLE });
    s += '<rect x="' + x0 + '" y="22" width="' + wA + '" height="34" rx="6" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<rect x="' + f1(x0 + wA) + '" y="22" width="' + wB + '" height="34" rx="6" fill="#ffedd5" stroke="' + ORANGE + '" stroke-width="2.5"/>';
    s += '<line x1="' + f1(x0 + wA) + '" y1="16" x2="' + f1(x0 + wA) + '" y2="62" stroke="' + PURPLE + '" stroke-width="4" stroke-linecap="round"/>';
    if (wA >= 36) s += num(x0 + wA / 2, 47, st.a, 22, BLUE);
    if (wB >= 36) s += num(x0 + wA + wB / 2, 47, st.b, 22, ORANGE);

    // Aligned comparison bars: Bar A (top) and Bar B (bottom) starting at x0
    s += T(52, 102, 'Thanh A', 'Bar A', { size: 22, weight: 800, fill: BLUE });
    s += '<rect class="bar-a" data-value="' + st.a + '" x="' + x0 + '" y="86" width="' + wA + '" height="36" rx="6" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>';

    s += T(52, 162, 'Thanh B', 'Bar B', { size: 22, weight: 800, fill: ORANGE });
    s += '<rect class="bar-b" data-value="' + st.b + '" x="' + x0 + '" y="146" width="' + wB + '" height="36" rx="6" fill="#ffedd5" stroke="' + ORANGE + '" stroke-width="2.5"/>';

    // Inside both bars: the equal part (= the smaller number). The longer bar also carries the difference, so no number is covered.
    if (wSmall >= 38) s += num(x0 + wSmall / 2, 112, st.small, 22, BLUE) + num(x0 + wSmall / 2, 172, st.small, 22, ORANGE);

    // Highlight difference segment on the longer bar
    if (st.diff > 0) {
      var diffY = st.a > st.b ? 86 : 146;
      s += '<rect class="bar-diff" data-value="' + st.diff + '" x="' + f1(x0 + wSmall) + '" y="' + diffY +
        '" width="' + wDiff + '" height="36" rx="5" fill="#fee2e2" stroke="' + RED + '" stroke-width="3" stroke-dasharray="6 4"/>';
      if (wDiff >= 34) s += num(x0 + wSmall + wDiff / 2, diffY + 26, st.diff, 22, RED);
      s += '<line x1="' + f1(x0 + wSmall) + '" y1="80" x2="' + f1(x0 + wSmall) + '" y2="188" stroke="' + MUTED + '" stroke-width="2.5" stroke-dasharray="5 5"/>';
    } else {
      s += '<line x1="' + f1(x0 + wA) + '" y1="80" x2="' + f1(x0 + wA) + '" y2="188" stroke="' + GREEN + '" stroke-width="3" stroke-dasharray="6 4"/>';
    }
    return s;
  }

  /** Static proportional bar diagram (viewBox 400 x H) for lesson.js figures.
   *  opts: { bigLabel, smallLabel, mode: 'ask'|'cut'|'add'|'transfer'|'show', unit, sumText, diffText, h } */
  function diagramSvg(sum, diff, opts) {
    opts = opts || {};
    var r = solve(sum, diff);
    var x0 = 118, maxW = 196, scale = maxW / r.big;
    var wBig = f1(r.big * scale), wSmall = f1(r.small * scale), wDiff = f1(r.diff * scale);
    var bigLab = opts.bigLabel || ['Số lớn', 'Bigger'];
    var smallLab = opts.smallLabel || ['Số bé', 'Smaller'];
    var mode = opts.mode || 'ask';
    var h = opts.h || 236;
    var s = '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>';

    // Row 1: Bigger bar
    s += T(58, 48, bigLab[0], bigLab[1], { size: 22, weight: 800, fill: BLUE });
    if (mode === 'cut') {
      s += '<rect class="bar-eq" data-value="' + r.small + '" x="' + x0 + '" y="32" width="' + wSmall + '" height="38" rx="6" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>';
      s += '<rect class="bar-diff" data-value="' + r.diff + '" x="' + f1(x0 + wSmall) + '" y="32" width="' + wDiff + '" height="38" rx="6" fill="#fee2e2" stroke="' + RED + '" stroke-width="3" stroke-dasharray="6 4"/>';
      s += num(x0 + wSmall / 2, 59, r.small, 22, BLUE);
      s += num(x0 + wSmall + wDiff / 2, 59, '−' + r.diff, 22, RED);
    } else if (mode === 'transfer') {
      var wHalf = f1((r.diff / 2) * scale);
      s += '<rect class="bar-eq" data-value="' + r.small + '" x="' + x0 + '" y="32" width="' + wSmall + '" height="38" rx="6" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>';
      s += '<rect class="bar-diff" data-value="' + (r.diff / 2) + '" x="' + f1(x0 + wSmall) + '" y="32" width="' + wHalf + '" height="38" rx="4" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>';
      s += '<rect class="bar-diff" data-value="' + (r.diff / 2) + '" x="' + f1(x0 + wSmall + wHalf) + '" y="32" width="' + wHalf + '" height="38" rx="4" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="2.5" stroke-dasharray="5 3"/>';
      s += num(x0 + wSmall / 2, 59, r.small, 22, BLUE);
      if (wHalf >= 28) {
        s += num(x0 + wSmall + wHalf / 2, 59, r.diff / 2, 22, GREEN);
        s += num(x0 + wSmall + wHalf * 1.5, 59, r.diff / 2, 22, ORANGE);
      }
    } else {
      s += '<rect class="bar-a" data-value="' + r.big + '" x="' + x0 + '" y="32" width="' + wBig + '" height="38" rx="6" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>';
      s += num(x0 + wBig / 2, 59, mode === 'ask' ? '?' : r.big, 22, BLUE);
    }

    // Row 2: Smaller bar
    s += T(58, 122, smallLab[0], smallLab[1], { size: 22, weight: 800, fill: ORANGE });
    s += '<rect class="bar-b" data-value="' + r.small + '" x="' + x0 + '" y="106" width="' + wSmall + '" height="38" rx="6" fill="#ffedd5" stroke="' + ORANGE + '" stroke-width="2.5"/>';
    s += num(x0 + wSmall / 2, 133, (mode === 'ask' || mode === 'add') ? (mode === 'add' ? r.small : '?') : r.small, 22, ORANGE);

    if (mode === 'add') {
      s += '<rect class="bar-diff" data-value="' + r.diff + '" x="' + f1(x0 + wSmall) + '" y="106" width="' + wDiff + '" height="38" rx="6" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3" stroke-dasharray="6 4"/>';
      s += num(x0 + wSmall + wDiff / 2, 133, '+' + r.diff, 22, GREEN);
    } else if (mode === 'transfer') {
      var wH = f1((r.diff / 2) * scale);
      s += '<rect class="bar-eq" data-value="' + (r.diff / 2) + '" x="' + f1(x0 + wSmall) + '" y="106" width="' + wH + '" height="38" rx="4" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="2.5" stroke-dasharray="5 3"/>';
      if (wH >= 28) s += num(x0 + wSmall + wH / 2, 133, '+' + (r.diff / 2), 22, ORANGE);
      var ax1 = f1(x0 + wSmall + wH * 1.5), ax2 = f1(x0 + wSmall + wH * 0.5);
      s += '<path d="M' + ax1 + ',72 Q' + f1((ax1 + ax2) / 2 + 12) + ',90 ' + ax2 + ',104" fill="none" stroke="' + ORANGE + '" stroke-width="3.5" stroke-linecap="round"/>';
    } else if (mode === 'ask' || mode === 'show') {
      s += '<rect class="bar-diff" data-value="' + r.diff + '" x="' + f1(x0 + wSmall) + '" y="106" width="' + wDiff + '" height="38" rx="6" fill="none" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="6 4"/>';
      s += num(x0 + wSmall + wDiff / 2, 133, opts.diffText || String(r.diff), 22, RED);
    }

    // Right-side sum bracket
    var bx = f1(x0 + wBig + 12);
    s += '<path d="M' + bx + ',36 H' + f1(bx + 10) + ' V140 H' + bx + '" fill="none" stroke="' + PURPLE + '" stroke-width="3.5" stroke-linecap="round"/>';
    var sumVal = mode === 'cut' ? String(sum - diff) : (mode === 'add' ? String(sum + diff) : (opts.sumText || String(sum)));
    s += num(bx + 44, 96, sumVal, 24, PURPLE);

    if (opts.footer) {
      s += T(200, h - 42, opts.footer[0], opts.footer[1], { size: 22, weight: 800, fill: opts.footerFill || INK });
    }
    return s + '</svg>';
  }

  var model = {
    PRESETS: PRESETS,
    solve: solve,
    check: check,
    splitState: splitState,
    move: move,
    tapeSvg: tapeSvg,
    diagramSvg: diagramSvg
  };

  function setBi(el, bi) {
    KL.ui.clear(el);
    el.appendChild(KL.i18n.node(bi));
  }

  function twoBarsWidget(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    KL.ui.addStyle('m4-sum-difference',
      '.sd4-lab .wk-seg button{min-height:46px;font-size:1rem}' +
      '.sd4-step{display:flex;align-items:center;justify-content:center;gap:.8rem;margin:.7rem 0}' +
      '.sd4-step .wk-btn{min-width:56px;min-height:52px;font-size:1.35rem;font-weight:800}' +
      '.sd4-read{display:flex;flex-wrap:wrap;justify-content:center;gap:.6rem 1.2rem;font-size:1.15rem;font-weight:800;margin:.4rem 0}' +
      '.sd4-pill{padding:.25rem .7rem;border-radius:10px;background:#f1f5f9}' +
      '.sd4-pill-a{background:#dbeafe;color:#1d4ed8}.sd4-pill-b{background:#ffedd5;color:#c2410c}.sd4-pill-d{background:#fee2e2;color:#dc2626}.sd4-pill-ok{background:#dcfce7;color:#15803d}');

    var st = { presetIdx: 0, a: PRESETS[0].startA, done: {} };
    var wrap = h('div.sd4-lab');
    host.appendChild(wrap);

    var seg = h('div.wk-seg', { role: 'group', 'data-role': 'presets' });
    wrap.appendChild(h('div.wk-controls', null, [
      h('div.wk-group', null, [bi({ vi: 'Chọn băng số', en: 'Choose a tape' }, 'span', 'wk-label'), seg])
    ]));

    var svg = S.create(400, 216, { alt: { vi: 'Hai thanh băng có tổng không đổi và vạch chia di chuyển được', en: 'Two bars with a fixed sum and a movable split mark' } });
    var g = S.el('g');
    svg.appendChild(g);
    wrap.appendChild(svg);

    var btnLeft = h('button.wk-btn', { type: 'button', 'data-role': 'left', 'aria-label': 'Dịch trái / Move left', onclick: function () { shift(-1); } }, '◀');
    var btnRight = h('button.wk-btn', { type: 'button', 'data-role': 'right', 'aria-label': 'Dịch phải / Move right', onclick: function () { shift(1); } }, '▶');
    var stepLabel = h('span.wk-value', { 'data-role': 'step-info' });
    wrap.appendChild(h('div.sd4-step', null, [btnLeft, stepLabel, btnRight]));

    var readout = h('div.sd4-read', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(readout);
    wrap.appendChild(msg);

    function current() { return PRESETS[st.presetIdx]; }

    function selectPreset(idx) {
      st.presetIdx = idx;
      st.a = PRESETS[idx].startA;
      draw();
    }

    function shift(dir) {
      var p = current();
      st.a = move(p.total, st.a, dir * p.step, p.step);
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
      var info = splitState(p.total, st.a);
      drawPresets();
      g.innerHTML = tapeSvg(p.total, st.a);
      btnLeft.disabled = st.a <= p.step;
      btnRight.disabled = st.a >= p.total - p.step;
      setBi(stepLabel, { vi: 'Bước: ' + p.step, en: 'Step: ' + p.step });

      KL.ui.clear(readout);
      readout.appendChild(h('span.sd4-pill.sd4-pill-a', { 'data-role': 'val-a' }, [bi({ vi: 'A = ' + info.a, en: 'A = ' + info.a })]));
      readout.appendChild(h('span.sd4-pill.sd4-pill-b', { 'data-role': 'val-b' }, [bi({ vi: 'B = ' + info.b, en: 'B = ' + info.b })]));
      var diffCls = info.diff === p.targetDiff ? 'sd4-pill sd4-pill-ok' : 'sd4-pill sd4-pill-d';
      readout.appendChild(h('span.' + diffCls.split(' ').join('.'), { 'data-role': 'val-diff' }, [
        bi({ vi: 'Hiệu = ' + info.diff, en: 'Diff = ' + info.diff })
      ]));

      if (info.diff === p.targetDiff) {
        if (!st.done[p.task]) { st.done[p.task] = true; ctx.done(p.task); }
        if (p.targetDiff === 0) {
          setBi(msg, {
            vi: 'Hai thanh đã bằng nhau (cùng bằng ' + info.a + '). Con chỉ dịch đi 6, đúng bằng một nửa hiệu 12 lúc đầu!',
            en: 'Both bars are now equal (' + info.a + ' each). You moved 6, exactly half of the starting difference 12!'
          });
        } else {
          setBi(msg, {
            vi: 'Đạt hiệu ' + info.diff + '! Thanh lớn = ' + info.big + ', thanh bé = ' + info.small + '. Thử lại: ' + info.big + ' + ' + info.small + ' = ' + info.total + '.',
            en: 'Difference is ' + info.diff + '! Bigger = ' + info.big + ', smaller = ' + info.small + '. Check: ' + info.big + ' + ' + info.small + ' = ' + info.total + '.'
          });
        }
      } else {
        setBi(msg, {
          vi: 'Tổng luôn là ' + info.total + '. Mỗi lần dịch vạch thêm ' + p.step + ', hiệu hai thanh đổi ' + (2 * p.step) + '.',
          en: 'Sum stays ' + info.total + '. Each step of ' + p.step + ' changes the difference by ' + (2 * p.step) + '.'
        });
      }
    }

    draw();
    return { destroy: function () {} };
  }

  twoBarsWidget.model = model;
  KL.registerWidget('m4-sum-difference/two-bars', twoBarsWidget);
})(typeof window !== 'undefined' ? window : globalThis);
