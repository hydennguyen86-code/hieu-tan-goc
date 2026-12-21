/* m5-difference-ratio widgets: "bar-ratio" = interactive two-bar tape diagram for Difference & Ratio problems.
 * Top bar = smaller number (1..6 equal parts); bottom bar = larger number (1..6 equal parts).
 * Highlights the extra parts (difference of parts) and computes one part + both numbers when exact,
 * or asks the learner to check the diagram when invalid/indivisible.
 * Pure model: KL.widgets['m5-difference-ratio/bar-ratio'].model (no DOM). */
(function (root) {
  'use strict';
  var KL = root.KL;

  var MIN_PARTS = 1;
  var MAX_PARTS = 6;
  var PART_PX = 44;
  var BAR_X0 = 110;
  var DIFF_PRESETS = [15, 30, 42];

  function clampParts(n) {
    if (n < MIN_PARTS) return MIN_PARTS;
    if (n > MAX_PARTS) return MAX_PARTS;
    return Math.round(n);
  }

  /** Solve difference-ratio problem for given (smallParts, bigParts, diff). */
  function solve(smallParts, bigParts, diff) {
    var diffParts = bigParts - smallParts;
    if (diffParts <= 0) {
      return { valid: false, reason: 'order', diffParts: diffParts, unit: null, small: null, big: null };
    }
    if (diff % diffParts !== 0) {
      return { valid: false, reason: 'indivisible', diffParts: diffParts, unit: null, small: null, big: null };
    }
    var unit = diff / diffParts;
    var small = unit * smallParts;
    var big = unit * bigParts;
    return { valid: true, reason: 'ok', diffParts: diffParts, unit: unit, small: small, big: big };
  }

  /** Verify whether a pair (small, big) satisfies both difference and ratio (a : b). */
  function verifyPair(small, big, diff, a, b) {
    return (big - small === diff) && (small * b === big * a);
  }

  /** Pixel length for k equal parts. */
  function barPx(parts) {
    return parts * PART_PX;
  }

  var model = {
    MIN_PARTS: MIN_PARTS,
    MAX_PARTS: MAX_PARTS,
    PART_PX: PART_PX,
    BAR_X0: BAR_X0,
    DIFF_PRESETS: DIFF_PRESETS,
    clampParts: clampParts,
    solve: solve,
    verifyPair: verifyPair,
    barPx: barPx
  };

  function setBi(el, bi) {
    el.textContent = '';
    el.appendChild(KL.i18n.node(bi));
  }

  function barRatio(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    // Default: 1 : 4 with diff 15 (unit = 5, small = 5, big = 20)
    // Task 1 (<= 3 clicks): small + (2), big + (5), diff 30 -> 2 : 5, diff 30
    // Task 2 (1 click): diff 42 -> 2 : 5, diff 42
    var st = { smallParts: 1, bigParts: 4, diff: 15 };

    KL.ui.addStyle('m5-difference-ratio',
      '.dr5-lab .wk-btn{min-height:44px;font-size:.95rem;font-weight:700}' +
      '.dr5-row2{display:grid;grid-template-columns:1fr 1fr;gap:.4rem;margin:.4rem 0}' +
      '.dr5-row3{display:grid;grid-template-columns:repeat(3,1fr);gap:.35rem;margin:.4rem 0}' +
      '.dr5-grp{display:flex;align-items:center;justify-content:space-between;gap:.35rem;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:.3rem .45rem}' +
      '.dr5-lab .wk-btn[aria-pressed="true"]{background:#7c3aed;color:#fff;border-color:#7c3aed}' +
      '.dr5-lab .wk-value.big{font-size:1.12rem;font-weight:800}'
    );

    var wrap = h('div.dr5-lab');
    host.appendChild(wrap);

    var svg = S.create(400, 240, {
      alt: {
        vi: 'Sơ đồ đoạn thẳng gồm số bé ở trên, số lớn ở dưới và phần chênh được tô cam ứng với hiệu',
        en: 'Two-bar tape diagram with smaller number on top, larger below, and the extra parts highlighted in orange'
      }
    });
    svg.setAttribute('data-role', 'diagram');
    wrap.appendChild(svg);

    var stepRow = h('div.dr5-row2', { 'data-role': 'steppers' });
    var smallGrp = h('div.dr5-grp');
    var bigGrp = h('div.dr5-grp');
    smallGrp.appendChild(bi({ vi: 'Số bé', en: 'Small' }, 'span', 'wk-label'));
    smallGrp.appendChild(h('button.wk-btn', {
      type: 'button', 'data-act': 'small-minus',
      onclick: function () { st.smallParts = clampParts(st.smallParts - 1); draw(); }
    }, [bi({ vi: '−', en: '−' })]));
    smallGrp.appendChild(h('button.wk-btn', {
      type: 'button', 'data-act': 'small-plus',
      onclick: function () { st.smallParts = clampParts(st.smallParts + 1); draw(); }
    }, [bi({ vi: '+', en: '+' })]));

    bigGrp.appendChild(bi({ vi: 'Số lớn', en: 'Large' }, 'span', 'wk-label'));
    bigGrp.appendChild(h('button.wk-btn', {
      type: 'button', 'data-act': 'big-minus',
      onclick: function () { st.bigParts = clampParts(st.bigParts - 1); draw(); }
    }, [bi({ vi: '−', en: '−' })]));
    bigGrp.appendChild(h('button.wk-btn', {
      type: 'button', 'data-act': 'big-plus',
      onclick: function () { st.bigParts = clampParts(st.bigParts + 1); draw(); }
    }, [bi({ vi: '+', en: '+' })]));

    stepRow.appendChild(smallGrp);
    stepRow.appendChild(bigGrp);
    wrap.appendChild(stepRow);

    var diffRow = h('div.dr5-row3', { role: 'group', 'data-role': 'diffs' });
    wrap.appendChild(diffRow);

    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(readout);
    wrap.appendChild(msg);

    function paintDiffs() {
      KL.ui.clear(diffRow);
      DIFF_PRESETS.forEach(function (d) {
        diffRow.appendChild(h('button.wk-btn', {
          type: 'button',
          'data-diff': String(d),
          'aria-pressed': st.diff === d ? 'true' : 'false',
          onclick: function () { st.diff = d; paintDiffs(); draw(); }
        }, [bi({ vi: 'Hiệu = ' + d, en: 'Gap = ' + d })]));
      });
    }

    function draw() {
      var res = solve(st.smallParts, st.bigParts, st.diff);
      var s = '<rect width="400" height="240" rx="16" fill="#f8fafc"/>';
      var i;

      s += S.t(200, 28, 'Tỉ số ' + st.smallParts + ' : ' + st.bigParts + ' · Hiệu ' + st.diff,
        'Ratio ' + st.smallParts + ' : ' + st.bigParts + ' · Gap ' + st.diff, { size: 22, weight: 800, fill: '#1e293b' });

      // Smaller bar (top)
      s += S.t(56, 92, 'Số bé', 'Small', { size: 22, weight: 800, fill: '#1d4ed8' });
      for (i = 0; i < st.smallParts; i++) {
        s += '<rect class="part-small" x="' + (BAR_X0 + i * PART_PX) + '" y="70" width="' + PART_PX + '" height="42" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"/>';
      }

      // Larger bar (bottom)
      s += S.t(56, 152, 'Số lớn', 'Large', { size: 22, weight: 800, fill: '#6d28d9' });
      for (i = 0; i < st.bigParts; i++) {
        var isExtra = i >= st.smallParts && st.bigParts > st.smallParts;
        s += '<rect class="part-big' + (isExtra ? ' part-extra' : '') + '" x="' + (BAR_X0 + i * PART_PX) + '" y="130" width="' + PART_PX + '" height="42" fill="' +
          (isExtra ? '#fed7aa' : '#ede9fe') + '" stroke="' + (isExtra ? '#c2410c' : '#6d28d9') + '" stroke-width="2.5"/>';
      }

      // Highlight gap bracket over extra parts
      if (st.bigParts > st.smallParts) {
        var gx1 = BAR_X0 + st.smallParts * PART_PX;
        var gx2 = BAR_X0 + st.bigParts * PART_PX;
        var gmid = (gx1 + gx2) / 2;
        s += '<line class="gap-guide" x1="' + gx1 + '" y1="70" x2="' + gx1 + '" y2="178" stroke="#c2410c" stroke-width="2" stroke-dasharray="5 4"/>';
        s += '<path class="gap-bracket" d="M' + gx1 + ',178 V188 H' + gx2 + ' V178" fill="none" stroke="#c2410c" stroke-width="3"/>';
        s += '<text x="' + gmid + '" y="218" text-anchor="middle" font-size="22" font-weight="800" fill="#c2410c">' + st.diff + '</text>';
      } else {
        s += S.t(242, 214, 'Kiểm lại sơ đồ!', 'Check diagram!', { size: 22, weight: 800, fill: '#dc2626' });
      }

      svg.innerHTML = s;

      KL.ui.clear(readout);
      if (res.valid) {
        readout.appendChild(bi({
          vi: '1 phần = ' + res.unit + ' · Số bé = ' + res.small + ' · Số lớn = ' + res.big,
          en: '1 part = ' + res.unit + ' · Small = ' + res.small + ' · Large = ' + res.big
        }, 'span', 'wk-value big'));
        setBi(msg, {
          vi: 'Hiệu số phần là ' + st.bigParts + ' − ' + st.smallParts + ' = ' + res.diffParts + ' phần, nên mỗi phần bằng ' + st.diff + ' : ' + res.diffParts + ' = ' + res.unit + '.',
          en: 'Difference of parts is ' + st.bigParts + ' − ' + st.smallParts + ' = ' + res.diffParts + ' parts, so one part is ' + st.diff + ' ÷ ' + res.diffParts + ' = ' + res.unit + '.'
        });
      } else if (res.reason === 'order') {
        readout.appendChild(bi({ vi: 'Kiểm lại sơ đồ', en: 'Check the diagram' }, 'span', 'wk-value big'));
        setBi(msg, {
          vi: 'Số lớn phải có nhiều phần hơn số bé để tạo ra phần chênh.',
          en: 'The larger bar must have more parts than the smaller bar to show a gap.'
        });
      } else {
        readout.appendChild(bi({ vi: 'Kiểm lại sơ đồ', en: 'Check the diagram' }, 'span', 'wk-value big'));
        setBi(msg, {
          vi: 'Hiệu ' + st.diff + ' không chia hết cho ' + res.diffParts + ' phần. Con thử đổi số phần hoặc đổi hiệu.',
          en: 'Gap ' + st.diff + ' does not divide evenly by ' + res.diffParts + ' parts. Try another ratio or gap.'
        });
      }

      if (st.smallParts === 2 && st.bigParts === 5 && st.diff === 30) ctx.done('t-build-2-5');
      if (st.smallParts === 2 && st.bigParts === 5 && st.diff === 42) ctx.done('t-change-diff');
    }

    paintDiffs();
    draw();
    return { destroy: function () {} };
  }

  barRatio.model = model;
  KL.registerWidget('m5-difference-ratio/bar-ratio', barRatio);
})(typeof window !== 'undefined' ? window : globalThis);
