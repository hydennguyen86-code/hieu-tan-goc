/* s3-baby-teeth/widgets.js — Interactive 4-quadrant dental arch.
 * Task 1 (predict-replace): predict how many of the 32 grown-up teeth REPLACE the 20 baby teeth (answer: 20).
 * Task 2 (explore-arch): shade 1/4 of the arch, tap to replace a baby tooth, and tap an empty back slot to grow a new molar.
 * Pure model + accessible clickable SVG (Rules 21, 43, 44, 46, 73, 74, 76).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var QUADRANTS = 4;
  var BABY_PER_Q = 5;
  var ADULT_PER_Q = 8;
  var BABY_TOTAL = QUADRANTS * BABY_PER_Q;
  var ADULT_TOTAL = QUADRANTS * ADULT_PER_Q;
  var REPLACED_TOTAL = BABY_TOTAL;
  var EXTRA_TOTAL = ADULT_TOTAL - BABY_TOTAL;

  function makeInitialSlots(mode) {
    var qs = [];
    for (var q = 0; q < QUADRANTS; q++) {
      var row = [];
      for (var i = 0; i < ADULT_PER_Q; i++) {
        row.push(mode === 'adult' ? 'adult' : (i < BABY_PER_Q ? 'baby' : 'empty'));
      }
      qs.push(row);
    }
    return qs;
  }

  function toggleTooth(slots, qIdx, sIdx) {
    var next = slots.map(function (row) { return row.slice(); });
    var cur = next[qIdx][sIdx];
    if (sIdx < BABY_PER_Q) {
      next[qIdx][sIdx] = cur === 'baby' ? 'adult' : 'baby';
    } else {
      next[qIdx][sIdx] = cur === 'empty' ? 'adult' : 'empty';
    }
    return next;
  }

  function countSlots(slots) {
    var baby = 0, adult = 0, replaced = 0, extra = 0, perQ = [];
    for (var q = 0; q < QUADRANTS; q++) {
      var c = 0;
      for (var i = 0; i < ADULT_PER_Q; i++) {
        if (slots[q][i] === 'baby') { baby++; c++; }
        else if (slots[q][i] === 'adult') {
          adult++; c++;
          if (i < BABY_PER_Q) replaced++;
          else extra++;
        }
      }
      perQ.push(c);
    }
    return { baby: baby, adult: adult, replaced: replaced, extra: extra, total: baby + adult, perQuadrant: perQ };
  }

  var model = {
    QUADRANTS: QUADRANTS,
    BABY_PER_Q: BABY_PER_Q,
    ADULT_PER_Q: ADULT_PER_Q,
    BABY_TOTAL: BABY_TOTAL,
    ADULT_TOTAL: ADULT_TOTAL,
    REPLACED_TOTAL: REPLACED_TOTAL,
    EXTRA_TOTAL: EXTRA_TOTAL,
    makeInitialSlots: makeInitialSlots,
    toggleTooth: toggleTooth,
    countSlots: countSlots,
    check: function (task, val) {
      if (task === 'predict-replace') return Number(val) === REPLACED_TOTAL;
      if (task === 'explore-arch') return Boolean(val);
      return false;
    }
  };

  function addBiText(S, svg, x, y, vi, en, opts) {
    var base = {
      x: x,
      y: y,
      'text-anchor': (opts && opts.anchor) || 'middle',
      'font-size': (opts && opts.size) || 20,
      'font-weight': (opts && opts.weight) || 700,
      fill: (opts && opts.fill) || '#1b4d3e'
    };
    svg.appendChild(S.el('text', Object.assign({}, base, { class: 'vi', text: vi })));
    svg.appendChild(S.el('text', Object.assign({}, base, { class: 'en', text: en })));
  }

  function dentalArchWidget(host, ctx) {
    var ui = KL.ui, S = KL.svg;
    var state = {
      slots: makeInitialSlots('baby'),
      highlightQuarter: false,
      predicted: false,
      replacedOne: false,
      grewExtra: false
    };

    var readout = ui.h('div', { class: 'kl-readout', 'aria-live': 'polite' });
    var svgWrap = ui.h('div', { class: 'kl-svg-wrap' });
    var controls = ui.h('div', { class: 'kl-controls' });
    var status = ui.h('div', { class: 'kl-status', 'aria-live': 'polite' });

    function checkExploreDone() {
      if (state.highlightQuarter && state.replacedOne && state.grewExtra && ctx && ctx.done) {
        ctx.done('explore-arch');
      }
    }

    function predict(n) {
      ui.clear(status);
      if (model.check('predict-replace', n)) {
        state.predicted = true;
        status.appendChild(ui.bi({
          vi: 'Đoán chuẩn! Đúng 20 răng vĩnh viễn mọc thay vào vị trí 20 răng sữa cũ; các răng hàm phía sau là mọc thêm vào chỗ trống. Hãy bấm thử trên sơ đồ!',
          en: 'Spot on! Exactly 20 grown-up teeth replace the 20 baby teeth; the back molars grow into new empty spaces. Try tapping teeth on the chart!'
        }, 'span'));
        if (ctx && ctx.done) ctx.done('predict-replace');
      } else {
        status.appendChild(ui.bi({
          vi: 'Chưa khớp đâu: mỗi chiếc răng sữa cũ rụng đi sẽ được thay bằng 1 răng vĩnh viễn. Bộ răng sữa ban đầu có mấy chiếc nhỉ? Con thử đoán lại!',
          en: 'Not quite: each baby tooth that falls out is replaced by 1 grown-up tooth. How many baby teeth are there to replace? Try again!'
        }, 'span'));
      }
      render();
    }

    function render() {
      var counts = countSlots(state.slots);
      ui.clear(readout);
      readout.appendChild(ui.bi({
        vi: 'Đang hiện: ' + counts.total + ' răng (Răng sữa: ' + counts.baby + ' · Thay chỗ cũ: ' + counts.replaced + ' · Mọc thêm phía sau: ' + counts.extra + ')',
        en: 'Shown: ' + counts.total + ' teeth (Baby: ' + counts.baby + ' · Replaced: ' + counts.replaced + ' · Extra back: ' + counts.extra + ')'
      }, 'span'));

      ui.clear(svgWrap);
      var svg = S.el('svg', {
        viewBox: '0 0 400 294',
        role: 'group',
        'aria-label': 'Mô hình 4 góc hàm răng tương tác / Interactive 4-corner dental arch'
      });

      svg.appendChild(S.el('rect', { x: 6, y: 6, width: 388, height: 282, rx: 14, fill: '#ffffff', stroke: '#9ec7b6', 'stroke-width': 2 }));
      if (state.highlightQuarter) {
        svg.appendChild(S.el('rect', { x: 14, y: 48, width: 184, height: 98, rx: 10, fill: '#fff3d6', stroke: '#d98a1c', 'stroke-width': 2, 'stroke-dasharray': '5 4' }));
      }
      svg.appendChild(S.el('line', { x1: 200, y1: 44, x2: 200, y2: 250, stroke: '#8fb2a6', 'stroke-width': 2, 'stroke-dasharray': '6 4' }));
      svg.appendChild(S.el('line', { x1: 14, y1: 148, x2: 386, y2: 148, stroke: '#8fb2a6', 'stroke-width': 2, 'stroke-dasharray': '6 4' }));

      addBiText(S, svg, 200, 34, 'Hàm trên', 'Upper jaw', { size: 21, weight: 800, fill: '#1b4d3e' });
      addBiText(S, svg, 200, 276, 'Hàm dưới', 'Lower jaw', { size: 21, weight: 700, fill: '#1b4d3e' });

      var rows = [
        { q: 0, dir: -1, y: 98 },
        { q: 1, dir: 1, y: 98 },
        { q: 2, dir: -1, y: 198 },
        { q: 3, dir: 1, y: 198 }
      ];

      rows.forEach(function (cfg) {
        for (var i = 0; i < ADULT_PER_Q; i++) {
          (function (qIdx, sIdx) {
            var st = state.slots[qIdx][sIdx];
            var cx = 200 + cfg.dir * (18 + sIdx * 22);
            var cy = cfg.y;
            var fillColor = st === 'baby' ? '#7fd1ae' : (st === 'adult' ? (sIdx < BABY_PER_Q ? '#2c7be5' : '#d97706') : '#edf2f0');
            var strokeColor = st === 'baby' ? '#1f6f54' : (st === 'adult' ? (sIdx < BABY_PER_Q ? '#184b99' : '#92400e') : '#9fb5ad');
            var lbl = 'Góc ' + (qIdx + 1) + ' răng ' + (sIdx + 1) + ' / Corner ' + (qIdx + 1) + ' tooth ' + (sIdx + 1);

            var g = S.el('g', {
              role: 'button',
              tabindex: '0',
              style: 'cursor:pointer;',
              'aria-label': lbl,
              'data-tooth': qIdx + '-' + sIdx
            });
            g.appendChild(S.el('rect', {
              x: cx - 8,
              y: cy - 15,
              width: 16,
              height: 30,
              rx: 5,
              fill: fillColor,
              stroke: strokeColor,
              'stroke-width': 2
            }));

            var activate = function () {
              state.slots = toggleTooth(state.slots, qIdx, sIdx);
              if (sIdx < BABY_PER_Q && state.slots[qIdx][sIdx] === 'adult') state.replacedOne = true;
              if (sIdx >= BABY_PER_Q && state.slots[qIdx][sIdx] === 'adult') state.grewExtra = true;
              checkExploreDone();
              render();
            };
            g.addEventListener('click', activate);
            g.addEventListener('keydown', function (e) {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                activate();
              }
            });
            svg.appendChild(g);
          })(cfg.q, i);
        }
      });

      svgWrap.appendChild(svg);
    }

    var row1 = ui.h('div', { class: 'kl-row' }, [
      ui.bi({ vi: '1) Đoán trước: Trong 32 răng vĩnh viễn, có mấy chiếc mọc THAY đúng chỗ răng sữa cũ? ', en: '1) Predict: Out of 32 grown-up teeth, how many REPLACE old baby teeth? ' }, 'span')
    ]);
    [10, 20, 32].forEach(function (n) {
      row1.appendChild(ui.h('button', {
        type: 'button',
        'data-pred-replace': String(n),
        onclick: function () { predict(n); }
      }, [ui.bi({ vi: n + ' chiếc', en: n + ' teeth' }, 'span')]));
    });

    var row2 = ui.h('div', { class: 'kl-row' }, [
      ui.h('button', {
        type: 'button',
        'data-mode': 'baby',
        onclick: function () { state.slots = makeInitialSlots('baby'); render(); }
      }, [ui.bi({ vi: 'Bộ răng sữa (20)', en: 'Baby set (20)' }, 'span')]),
      ui.h('button', {
        type: 'button',
        'data-mode': 'adult',
        onclick: function () {
          if (!state.predicted) {
            ui.clear(status);
            status.appendChild(ui.bi({ vi: 'Hãy đoán ở mục 1 trước khi xem đủ bộ 32 răng nhé!', en: 'Predict in step 1 before showing all 32 teeth!' }, 'span'));
            return;
          }
          state.slots = makeInitialSlots('adult');
          render();
        }
      }, [ui.bi({ vi: 'Bộ răng vĩnh viễn (32)', en: 'Grown-up set (32)' }, 'span')]),
      ui.h('button', {
        type: 'button',
        'data-toggle-quarter': '1',
        onclick: function () {
          state.highlightQuarter = !state.highlightQuarter;
          checkExploreDone();
          render();
        }
      }, [ui.bi({ vi: 'Tô 1/4 cung hàm', en: 'Shade 1/4 of mouth' }, 'span')])
    ]);

    controls.appendChild(row1);
    controls.appendChild(row2);
    host.appendChild(readout);
    host.appendChild(svgWrap);
    host.appendChild(controls);
    host.appendChild(status);
    render();
  }

  dentalArchWidget.model = model;
  KL.registerWidget('s3-baby-teeth/dental-arch', dentalArchWidget);
})(typeof window !== 'undefined' ? window : globalThis);
